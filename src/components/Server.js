const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const { Client } = require('pg');
const cors = require('cors');
const bcrypt = require('bcrypt');
const multer = require('multer');
const upload = multer();

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

const corsOptions = {
  origin: '*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

const dbConfig = {
  user: 'postgres',
  host: 'localhost',
  database: 'OBHS',
  password: '1234',
  port: 5432,
};



//login

app.post('/api/login', async (req, res) => {
  const client = new Client(dbConfig);
  const { username, password } = req.body;

  try {
    await client.connect();

    const result = await client.query('SELECT * FROM tbl_login WHERE username = $1', [username]);

    const user = result.rows[0];

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.login_password);

      if (isPasswordValid) {
        let userType;
        let userId;
        let fname;
        let status;

        if (user.login_type === 'Customer') {
          const customerResult = await client.query('SELECT * FROM tbl_customer WHERE username = $1', [username]);
          const customer = customerResult.rows[0];

          userType = 'Customer';
          userId = customer.customer_id;
          fname = customer.c_fname;
          status = customer.c_status;

        } else if (user.login_type === 'Staff') {
          const staffResult = await client.query('SELECT * FROM tbl_staff WHERE username = $1', [username]);
          const staff = staffResult.rows[0];

          userType = 'Staff';
          userId = staff.staff_id;
          fname = staff.s_fname;
          status = staff.s_status;

        } else {
          userType = 'Admin';
          userId = null;
          fname = 'Admin';
          status = true; // Assuming Admin users are always active
        }

        if (status) {
          res.json({ success: true, userType, userId, fname });
        } else {
          res.json({ success: false, message: 'Account is deactivated. Please contact Administrator.' });
        }
      } else {
        res.json({ success: false, message: 'Invalid username or password' });
      }
    } else {
      res.json({ success: false, message: 'Invalid username or password' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ success: false, message: 'An error occurred during login' });
  } finally {
    client.end();
  }
});




// fetch statistics
app.get('/api/statistics', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    // Fetch total number of customers
    const customersQuery = 'SELECT COUNT(*) FROM tbl_customer';
    const customersResult = await client.query(customersQuery);
    const customersCount = customersResult.rows[0].count;

    // Fetch total number of staff
    const staffQuery = 'SELECT COUNT(*) FROM tbl_staff';
    const staffResult = await client.query(staffQuery);
    const staffCount = staffResult.rows[0].count;

    // Fetch total number of houseboats
    const houseboatsQuery = 'SELECT COUNT(*) FROM tbl_houseboat';
    const houseboatsResult = await client.query(houseboatsQuery);
    const houseboatsCount = houseboatsResult.rows[0].count;

    // Fetch total number of foods
    const foodsQuery = 'SELECT COUNT(*) FROM tbl_food';
    const foodsResult = await client.query(foodsQuery);
    const foodsCount = foodsResult.rows[0].count;

    res.status(200).json({
      customers: customersCount,
      staff: staffCount,
      houseboats: houseboatsCount,
      foods: foodsCount,
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});




//Customer add

app.post('/api/register', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

    const usernameCheckQuery = 'SELECT * FROM tbl_Login WHERE Username = $1';
    const usernameCheckValues = [formData.username];
    const usernameCheckResult = await client.query(usernameCheckQuery, usernameCheckValues);

    if (usernameCheckResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Username already exists' });
    }

    const phoneCheckQuery = 'SELECT * FROM tbl_Customer WHERE C_phone = $1';
    const phoneCheckValues = [formData.phone];
    const phoneCheckResult = await client.query(phoneCheckQuery, phoneCheckValues);

    if (phoneCheckResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Phone number already exists' });
    }

    const hashedPassword = await bcrypt.hash(formData.password, 10);

    const loginQuery = 'INSERT INTO tbl_Login(Username, login_password, login_type, login_status) VALUES($1, $2, $3, $4)';
    const loginValues = [formData.username, hashedPassword, 'Customer', '1'];

    await client.query(loginQuery, loginValues);

    const customerQuery = 'INSERT INTO tbl_Customer(Username, C_fname, C_mname, C_lname, C_city, C_state, C_dist, C_pin, C_street, C_phone, C_dob, C_gender, C_reg, C_status) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)';
    const customerValues = [formData.username, formData.fname, formData.mname, formData.lname, formData.city, formData.state, formData.dist, formData.pin, formData.street, formData.phone, formData.dob, formData.gender, new Date(), true];

    await client.query(customerQuery, customerValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error registering user:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//Customer view

app.get('/api/Customers', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const query = 'SELECT * FROM tbl_customer';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//Customer edit get customer by id

app.get('/api/Customers/:customerId', async (req, res) => {
  try {
    const client = new Client(dbConfig);
    await client.connect();

    const customerId = req.params.customerId;
    const query = 'SELECT * FROM tbl_customer WHERE customer_id = $1';
    const result = await client.query(query, [customerId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching customer details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

//Update customer by id

app.put('/api/Customers/:customerId', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();
    await client.query('BEGIN');

    const customerId = req.params.customerId;
    const formData = req.body;

    const updateCustomerQuery = `
      UPDATE tbl_Customer
      SET c_fname = $1, c_mname = $2, c_lname = $3, c_city = $4,
          c_state = $5, c_dist = $6, c_pin = $7, c_street = $8,
          c_phone = $9, c_dob = $10, c_gender = $11, c_status = $12
      WHERE customer_id = $13
    `;
    const updateCustomerValues = [
      formData.fname,
      formData.mname,
      formData.lname,
      formData.city,
      formData.state,
      formData.dist,
      formData.pin,
      formData.street,
      formData.phone,
      formData.dob,
      formData.gender,
      formData.c_status, 
      customerId,
    ];

    await client.query(updateCustomerQuery, updateCustomerValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Customer data updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating customer data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//Profile


app.put('/api/Profile/:customerId', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;
    const customerId = req.params.customerId;

    const updateCustomerQuery = `
      UPDATE tbl_Customer
      SET c_fname = $1, c_mname = $2, c_lname = $3, c_city = $4,
          c_state = $5, c_dist = $6, c_pin = $7, c_street = $8,
          c_phone = $9, c_dob = $10, c_gender = $11
      WHERE customer_id = $12
    `;
    const updateCustomerValues = [
      formData.fname,
      formData.mname,
      formData.lname,
      formData.city,
      formData.state,
      formData.dist,
      formData.pin,
      formData.street,
      formData.phone,
      formData.dob,
      formData.gender,
      customerId,
    ];

    await client.query(updateCustomerQuery, updateCustomerValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Profile updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating customer data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});



//staff add

app.post('/api/addStaff', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

    const usernameCheckQuery = 'SELECT * FROM tbl_Login WHERE Username = $1';
    const usernameCheckValues = [formData.Username];
    const usernameCheckResult = await client.query(usernameCheckQuery, usernameCheckValues);

    if (usernameCheckResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Username already exists' });
    }

    const phoneCheckQuery = 'SELECT * FROM tbl_Staff WHERE S_phone = $1';
    const phoneCheckValues = [formData.Phone];
    const phoneCheckResult = await client.query(phoneCheckQuery, phoneCheckValues);

    if (phoneCheckResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Phone number already exists' });
    }

    const hashedPassword = await bcrypt.hash(formData.Password, 10);

    const loginQuery = 'INSERT INTO tbl_Login(Username, login_password, login_type, login_status) VALUES($1, $2, $3, $4)';
    const loginValues = [formData.Username, hashedPassword, 'Staff', '1'];

    await client.query(loginQuery, loginValues);

    const staffQuery = 'INSERT INTO tbl_Staff(Username, S_fname, S_mname, S_lname, S_city, S_state, S_dist, S_pin, S_street, S_phone, S_dob, S_gender, S_join, S_status, S_role, S_experience) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)';
    const staffValues = [formData.Username, formData.Fname, formData.Mname, formData.Lname, formData.City, formData.State, formData.District, formData.Pin, formData.Street, formData.Phone, formData.Dob, formData.Gender, new Date(), true, formData.Role, formData.Experience];

    await client.query(staffQuery, staffValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Staff registered successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error registering staff:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//staff view

app.get('/api/Staffs', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();

    const query = 'SELECT * FROM tbl_staff';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching Staffs:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


// Get staff by ID
app.get('/api/Staffs/:staffId', async (req, res) => {
  try {
    const client = new Client(dbConfig);


    await client.connect();

    const staffId = req.params.staffId;
    const query = 'SELECT * FROM tbl_staff WHERE staff_id = $1';
    const result = await client.query(query, [staffId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching staff details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// Update staff by ID
app.put('/api/Staffs/:staffId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const staffId = req.params.staffId;
    const formData = req.body;

    const updateStaffQuery = `
      UPDATE tbl_staff
      SET s_fname = $1, s_mname = $2, s_lname = $3, s_city = $4,
          s_state = $5, s_dist = $6, s_pin = $7, s_street = $8,
          s_phone = $9, s_dob = $10, s_gender = $11, s_status = $12,
          s_role = $13, s_experience = $14
      WHERE staff_id = $15
    `;
    const status = typeof formData.status === 'boolean' ? formData.status : false;

    const updateStaffValues = [
      formData.fname,
      formData.mname,
      formData.lname,
      formData.city,
      formData.state,
      formData.dist,
      formData.pin,
      formData.street,
      formData.phone,
      formData.dob,
      formData.gender,
      formData.status, 
      formData.role,   
      formData.experience,
      staffId,
    ];

    await client.query(updateStaffQuery, updateStaffValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Staff data updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating staff data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//add cat

app.post('/api/Acat', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

    // Convert category name to both uppercase and lowercase for case-insensitive check
    const lowerCaseCatName = formData.Catname.toLowerCase();
    const upperCaseCatName = formData.Catname.toUpperCase();

    // Check if the category name already exists in both cases
    const checkCatQuery = 'SELECT * FROM tbl_Category WHERE LOWER(cat_name) = $1 OR UPPER(cat_name) = $2';
    const checkCatValues = [lowerCaseCatName, upperCaseCatName];
    const checkCatResult = await client.query(checkCatQuery, checkCatValues);

    if (checkCatResult.rows.length > 0) {
      // Category name already exists
      res.status(400).json({ success: false, message: 'Category already exists' });
      return;
    }

    // Insert the new category
    const catQuery = 'INSERT INTO tbl_Category(cat_name, cat_desc, cat_status) VALUES($1, $2, $3)';
    const catValues = [formData.Catname, formData.Catdesc, true];
    await client.query(catQuery, catValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Category added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error adding category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});



//cat view

app.get('/api/Category', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();

    const query = 'SELECT * FROM tbl_category';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


// Get cat by ID
app.get('/api/Category/:categoryId', async (req, res) => {
  try {
    const client = new Client(dbConfig);


    await client.connect();

    const categoryId = req.params.categoryId;
    const query = 'SELECT * FROM tbl_category WHERE cat_id = $1';
    const result = await client.query(query, [categoryId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'category not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching category details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// Update cat by ID
app.put('/api/Category/:categoryId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const categoryId = req.params.categoryId;
    const formData = req.body;

    // Check if the updated category name already exists (excluding the current category)
    const checkCatQuery = 'SELECT * FROM tbl_category WHERE LOWER(cat_name) = $1 AND cat_id != $2';
    const checkCatValues = [formData.catname.toLowerCase(), categoryId];
    const checkCatResult = await client.query(checkCatQuery, checkCatValues);

    if (checkCatResult.rows.length > 0) {
      // Category name already exists
      res.status(400).json({ success: false, message: 'Category already exists!' });
      return;
    }

    const updateCategoryQuery = `
      UPDATE tbl_category
      SET cat_name = $1, cat_desc = $2, cat_status = $3
      WHERE cat_id = $4
    `;
    const status = typeof formData.status === 'boolean' ? formData.status : false;

    const updateCategoryValues = [
      formData.catname,
      formData.catdesc,
      formData.catstatus,
      categoryId,
    ];

    await client.query(updateCategoryQuery, updateCategoryValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Category updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//subcat

//fetch existing categories
app.get('/api/Categories', async (req, res) => {
  const client = new Client(dbConfig);

  try {

    await client.connect();

    const query = 'SELECT * FROM tbl_category';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});

//  subcategory addition

app.post('/api/Asubcat', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

    const catQuery = 'SELECT cat_id FROM tbl_category WHERE cat_name = $1';
    const catValues = [formData.categoryName];
    const catResult = await client.query(catQuery, catValues);

    if (catResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Category not found' });
    }

    const catId = catResult.rows[0].cat_id;

    const subcatQuery = 'INSERT INTO tbl_subcategory(cat_id, subcat_name, subcat_desc, subcat_status) VALUES($1, $2, $3, $4)';
    const subcatValues = [catId, formData.subcatName, formData.subcatDesc, true];

    await client.query(subcatQuery, subcatValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Subcategory Added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error Adding Subcategory:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//subcat view

app.get('/api/Subcategory', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();

    const query = `
    SELECT 
      s.*,
      c.cat_name
    FROM tbl_subcategory s
    INNER JOIN tbl_category c ON s.cat_id = c.cat_id`;

  const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching subcategory:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//edit subcat

// Get subcategory by ID
app.get('/api/Subcategory/:subcategoryId', async (req, res) => {
  const client = new Client(dbConfig);

  try {

    await client.connect();

    const subcategoryId = req.params.subcategoryId;
    const query = `
      SELECT 
        s.*,
        c.cat_name
      FROM tbl_subcategory s
      INNER JOIN tbl_category c ON s.cat_id = c.cat_id
      WHERE s.subcat_id = $1
    `;
    const result = await client.query(query, [subcategoryId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Subcategory not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching subcategory details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});


// Update subcategory by ID
app.put('/api/Subcategory/:subcategoryId', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();
    await client.query('BEGIN');

    const subcategoryId = req.params.subcategoryId;
    const formData = req.body;

    const updateSubcategoryQuery = `
      UPDATE tbl_subcategory
      SET subcat_name = $1, subcat_desc = $2, subcat_status= $3, cat_id = (
        SELECT cat_id FROM tbl_category WHERE cat_name = $4
      )
      WHERE subcat_id = $5
    `;

    const updateSubcategoryValues = [
      formData.subcatName,
      formData.subcatDesc,
      formData.subcatstatus,
      formData.categoryName,
      subcategoryId,
    ];

    await client.query(updateSubcategoryQuery, updateSubcategoryValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Subcategory updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating subcategory:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//boat

// Fetch existing subcategories
app.get('/api/Subcategories', async (req, res) => {
  const client = new Client(dbConfig);

  try {
 

    await client.connect();

    const query = 'SELECT s.*, c.cat_name FROM tbl_subcategory s JOIN tbl_category c ON s.cat_id = c.cat_id';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching subcategories:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});

// Boat addition
app.post('/api/Aboat', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;


    const checkBoatQuery = 'SELECT * FROM tbl_houseboat WHERE LOWER(boat_reg_no) = LOWER($1)';
    const checkBoatValues = [formData.boatRegNo];
    const checkBoatResult = await client.query(checkBoatQuery, checkBoatValues);


    if (checkBoatResult.rows.length > 0) {
      res.status(400).json({ success: false, message: 'Boat registration number must be unique' });
      return;
    }

    const boatQuery = 'INSERT INTO tbl_houseboat(subcat_id, boat_name, boat_reg_no, boat_status) VALUES($1, $2, $3, $4)';
    const boatValues = [formData.subcategoryId, formData.boatName, formData.boatRegNo, true];

    await client.query(boatQuery, boatValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Boat Added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error Adding Boat:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


//boat view

app.get('/api/Boats', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();

    const query = `
  SELECT 
    b.*,
    s.subcat_name,
    c.cat_name
  FROM tbl_houseboat b
  INNER JOIN tbl_subcategory s ON b.subcat_id = s.subcat_id
  LEFT JOIN tbl_category c ON s.cat_id = c.cat_id`;
  

  const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching boats:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//Edit Boat

// Get boat by ID
app.get('/api/Uboat/:boatId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
   
    await client.connect();

    const boatId = req.params.boatId;
    const query = 'SELECT * FROM tbl_houseboat WHERE boat_id = $1';
    const result = await client.query(query, [boatId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Boat not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching boat details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Update boat by ID
app.put('/api/Uboat/:boatId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const boatId = req.params.boatId;
    const formData = req.body;

    const checkBoatQuery = 'SELECT * FROM tbl_houseboat WHERE LOWER(boat_reg_no) = LOWER($1) AND boat_id != $2';
    const checkBoatValues = [formData.boatRegNo, boatId];
    const checkBoatResult = await client.query(checkBoatQuery, checkBoatValues);

    if (checkBoatResult.rows.length > 0) {
      res.status(400).json({ success: false, message: 'Boat registration number already exists!' });
      return;
    }

    const updateBoatQuery = `
      UPDATE tbl_houseboat
      SET boat_name = $1, boat_reg_no = $2, subcat_id = $3, boat_status = $4
      WHERE boat_id = $5
    `;

    const updateBoatValues = [
      formData.boatName,
      formData.boatRegNo,
      formData.subcategoryId,
      formData.status,
      boatId,
    ];

    await client.query(updateBoatQuery, updateBoatValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Boat updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating boat:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


// Add food category
app.post('/api/Afoodcat', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

    const checkFoodCatQuery = 'SELECT * FROM tbl_foodcategory WHERE LOWER(fcat_name) = LOWER($1)';
    const checkFoodCatValues = [formData.FoodCatname];
    const checkFoodCatResult = await client.query(checkFoodCatQuery, checkFoodCatValues);

    if (checkFoodCatResult.rows.length > 0) {
      res.status(400).json({ success: false, message: 'Food category already exists!' });
      return;
    }

    const foodCatQuery = 'INSERT INTO tbl_foodcategory(fcat_name, fcat_desc, fcat_status) VALUES($1, $2, $3)';
    const foodCatValues = [formData.FoodCatname, formData.FoodCatdesc, true];

    await client.query(foodCatQuery, foodCatValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Food Category Added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error Adding Food Category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


//food cat view

app.get('/api/Foodcategory', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();

    const query = 'SELECT * FROM tbl_foodcategory';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//edit food cat

// Get food category by ID
app.get('/api/FoodCategory/:foodCategoryId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
   

    await client.connect();

    const foodCategoryId = req.params.foodCategoryId;
    const query = 'SELECT * FROM tbl_foodcategory WHERE fcat_id = $1';
    const result = await client.query(query, [foodCategoryId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Food category not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching food category details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Update food category by ID
app.put('/api/FoodCategory/:foodCategoryId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const foodCategoryId = req.params.foodCategoryId;
    const formData = req.body;

    // Check if the new food category name already exists
    const checkQuery = 'SELECT * FROM tbl_foodcategory WHERE LOWER(fcat_name) = LOWER($1) AND fcat_id <> $2';
    const checkResult = await client.query(checkQuery, [formData.fcatname, foodCategoryId]);

    if (checkResult.rows.length > 0) {
      // Food category name already exists
      return res.status(400).json({ success: false, message: 'Food category name already exists' });
    }

    // Continue with the update if the name is unique
    const updateFoodCategoryQuery = `
      UPDATE tbl_foodcategory
      SET fcat_name = $1, fcat_desc = $2, fcat_status = $3
      WHERE fcat_id = $4
    `;

    const updateFoodCategoryValues = [
      formData.fcatname,
      formData.fcatdesc,
      formData.fcatstatus,
      foodCategoryId,
    ];

    await client.query(updateFoodCategoryQuery, updateFoodCategoryValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Food category updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating food category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


// add food

// Fetch existing food categories
app.get('/api/FoodCategories', async (req, res) => {
  const client = new Client(dbConfig);

  try {

    await client.connect();

    const query = 'SELECT * FROM tbl_foodcategory';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching food categories:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});

// Food addition
app.post('/api/AddFood', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

    const checkQuery = 'SELECT * FROM tbl_food WHERE LOWER(food_name) = LOWER($1)';
    const checkValues = [formData.foodName];
    const checkResult = await client.query(checkQuery, checkValues);

    if (checkResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Food already exists!' });
    }

    const fcatQuery = 'SELECT fcat_id FROM tbl_foodcategory WHERE fcat_name = $1';
    const fcatValues = [formData.foodCategory];
    const fcatResult = await client.query(fcatQuery, fcatValues);

    if (fcatResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Food category not found' });
    }

    const fcatId = fcatResult.rows[0].fcat_id;

    const foodQuery = 'INSERT INTO tbl_food(fcat_id, food_name, food_desc, food_status) VALUES($1, $2, $3, $4)';
    const foodValues = [fcatId, formData.foodName, formData.foodDesc, true];

    await client.query(foodQuery, foodValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Food Added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error Adding Food:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


//view food
app.get('/api/Foods', async (req, res) => {
  const client = new Client(dbConfig);


  try {
    await client.connect();

    const query = 'SELECT f.*, fc.fcat_name FROM tbl_food f INNER JOIN tbl_foodcategory fc ON f.fcat_id = fc.fcat_id';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching food:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//edit food

// Fetch food by ID
app.get('/api/Food/:foodId', async (req, res) => {
  const client = new Client(dbConfig);

  try {


    await client.connect();

    const foodId = req.params.foodId;
    const query = `
      SELECT 
        f.*,
        fc.fcat_name
      FROM tbl_food f
      INNER JOIN tbl_foodcategory fc ON f.fcat_id = fc.fcat_id
      WHERE f.food_id = $1
    `;
    const result = await client.query(query, [foodId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Food not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching food details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});

// Update food by ID
app.put('/api/Food/:foodId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const foodId = req.params.foodId;
    const formData = req.body;

    const checkQuery = 'SELECT * FROM tbl_food WHERE LOWER(food_name) = LOWER($1) AND food_id <> $2';
    const checkValues = [formData.foodName, foodId];
    const checkResult = await client.query(checkQuery, checkValues);

    if (checkResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Food name already exists' });
    }

    const updateFoodQuery = `
      UPDATE tbl_food
      SET food_name = $1, food_desc = $2, food_status = $3, fcat_id = (
        SELECT fcat_id FROM tbl_foodcategory WHERE fcat_name = $4
      )
      WHERE food_id = $5
    `;

    const updateFoodValues = [
      formData.foodName,
      formData.foodDesc,
      formData.foodStatus,
      formData.categoryName,
      foodId,
    ];

    await client.query(updateFoodQuery, updateFoodValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Food updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating food:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


//Add package

// Fetch boats
app.get('/api/Boats', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const result = await client.query('SELECT boat_id, boat_name, boat_reg_no FROM tbl_houseboat');
    res.json({ data: result.rows });
  } catch (error) {
    console.error('Error fetching boats:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    await client.end();
  }
});

// Add Package Master

app.post('/api/Apackage', upload.single('image'), async (req, res) => {
  const client = new Client(dbConfig);
  const { boatId, pkgName, noPersons, pkgPrice, pkgDesc } = req.body;
  const image = req.file;

  try {
    await client.connect();
    await client.query('BEGIN');

    // Check if the boat_id already exists in tbl_package_mast
    const checkBoatQuery = 'SELECT boat_id FROM tbl_package_mast WHERE boat_id = $1';
    const checkBoatValues = [boatId];
    const checkBoatResult = await client.query(checkBoatQuery, checkBoatValues);

    if (checkBoatResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Boat already allotted to another package' });
    }

    // Check if the package name already exists (case-insensitive)
    const checkPackageQuery =
      'SELECT pkg_name FROM tbl_package_mast WHERE LOWER(pkg_name) = LOWER($1)';
    const checkPackageValues = [pkgName];
    const checkPackageResult = await client.query(checkPackageQuery, checkPackageValues);

    if (checkPackageResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Package name must be unique' });
    }

    const pkgQuery =
      'INSERT INTO tbl_package_mast(boat_id, pkg_name, no_persons, pkg_price, pkg_desc, pkg_image, pkg_status) VALUES($1, $2, $3, $4, $5, $6, true)';
    const pkgValues = [
      boatId,
      pkgName,
      noPersons,
      pkgPrice,
      pkgDesc,
      image ? image.buffer : null,
    ];
    await client.query(pkgQuery, pkgValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Package Master Added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error Adding Package Master:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


//view package

app.get('/api/Packages', async (req, res) => {
  const client = new Client(dbConfig);
  try {
    await client.connect();

    const query = 'SELECT pm.*, b.boat_name FROM tbl_package_mast pm INNER JOIN tbl_houseboat b ON pm.boat_id = b.boat_id';
    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching packages:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//edit package

// Fetch package by ID
app.get('/api/Package/:packageId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const packageId = req.params.packageId;
    const query = `
      SELECT 
        pm.*,
        b.boat_name
      FROM tbl_package_mast pm
      INNER JOIN tbl_houseboat b ON pm.boat_id = b.boat_id
      WHERE pm.pkg_mast_id = $1
    `;
    const result = await client.query(query, [packageId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching package details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});

// Update package by ID

app.put('/api/Package/:packageId', upload.single('image'), async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const packageId = req.params.packageId;
    const formData = req.body;
    const image = req.file ? req.file.buffer : null; // Check if image exists

    // Fetch existing package data for uniqueness check
    const existingPackageQuery = 'SELECT pkg_name, boat_id FROM tbl_package_mast WHERE pkg_mast_id = $1';
    const existingPackageResult = await client.query(existingPackageQuery, [packageId]);

    if (existingPackageResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    const existingPkgName = existingPackageResult.rows[0].pkg_name.toLowerCase();
    const existingBoatId = existingPackageResult.rows[0].boat_id;

    const updatedPkgName = formData.pkgName.toLowerCase();

    if (existingPkgName !== updatedPkgName) {
      // Package name is being changed, perform uniqueness check
      const checkUniqueNameQuery =
        'SELECT pkg_name FROM tbl_package_mast WHERE boat_id = $1 AND LOWER(pkg_name) = LOWER($2)';
      const checkUniqueNameValues = [formData.boatId, formData.pkgName];
      const checkUniqueNameResult = await client.query(checkUniqueNameQuery, checkUniqueNameValues);

      if (checkUniqueNameResult.rows.length > 0) {
        await client.query('ROLLBACK');
        return res.status(400).json({ success: false, message: 'Package name already exists' });
      }
    }

    if (existingBoatId !== formData.boatId) {
      // Boat ID is being changed, perform uniqueness check
      const checkUniqueBoatIdQuery =
        'SELECT pkg_name FROM tbl_package_mast WHERE boat_id = $1 AND pkg_mast_id != $2';
      const checkUniqueBoatIdValues = [formData.boatId, packageId];
      const checkUniqueBoatIdResult = await client.query(checkUniqueBoatIdQuery, checkUniqueBoatIdValues);
    
      if (checkUniqueBoatIdResult.rows.length > 0) {
        await client.query('ROLLBACK');
        return res.status(400).json({ success: false, message: 'Boat is already allocated to another Package' });
      }
    }
    

    const updatePackageQuery = `
      UPDATE tbl_package_mast
      SET boat_id = $1, pkg_name = $2, no_persons = $3, pkg_price = $4, pkg_desc = $5, pkg_status = $6, pkg_image = $7
      WHERE pkg_mast_id = $8
    `;

    const updatePackageValues = [
      formData.boatId,
      formData.pkgName,
      formData.noPersons,
      formData.pkgPrice,
      formData.pkgDesc,
      formData.pkgStatus,
      image,
      packageId,
    ];

    await client.query(updatePackageQuery, updatePackageValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Package updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating package:', error);
    res.status(500).json({ success: false, message: 'An error occurred' });
  } finally {
    await client.end();
  }
});


// Add FP

// Fetch foods
app.get('/api/Foods', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const result = await client.query('SELECT food_id, food_name FROM tbl_food');
    res.json({ data: result.rows });
  } catch (error) {
    console.error('Error fetching foods:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//fetch package 
app.get('/api/ApackageNames', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const result = await client.query('SELECT pkg_mast_id, pkg_name FROM tbl_package_mast');
    res.json({ data: result.rows });
  } catch (error) {
    console.error('Error fetching package names:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    await client.end();
  }
});

// Add Package Child
app.post('/api/AFP', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const formData = req.body;

  // Check if the food ID already exists in the package
    const checkFoodQuery = 'SELECT pkg_mast_id FROM tbl_package_child WHERE food_id = $1 AND pkg_mast_id = $2';
    const checkFoodValues = [formData.foodId, formData.pkgName];
    const checkFoodResult = await client.query(checkFoodQuery, checkFoodValues);

    if (checkFoodResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Food already exists in the package' });
    }


    // Check if the package ID is valid
    const pkgQuery = 'SELECT pkg_mast_id FROM tbl_package_mast WHERE pkg_mast_id = $1';
    const pkgValues = [formData.pkgName];
    const pkgResult = await client.query(pkgQuery, pkgValues);

    if (pkgResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Invalid Package ID' });
    }

    const pkgChildQuery = 'INSERT INTO tbl_package_child(pkg_mast_id, food_id) VALUES($1, $2)';
    const pkgChildValues = [pkgResult.rows[0].pkg_mast_id, formData.foodId];
    await client.query(pkgChildQuery, pkgChildValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Package Child Added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error Adding Package Child:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});



//view FP

app.get('/api/FP', async (req, res) => {
  const client = new Client(dbConfig);
  try {
    await client.connect();

    const query = `
    SELECT
    pc.pkg_child_id,
    pm.pkg_name,
    tf.food_name
FROM
    tbl_package_child pc
JOIN
    tbl_package_mast pm ON pc.pkg_mast_id = pm.pkg_mast_id
JOIN
    tbl_food tf ON pc.food_id = tf.food_id;
    `;

    const result = await client.query(query);

    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching packages:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//edit fp


// Fetch fp by ID
app.get('/api/AFP/:PkgcId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const PkgcId = req.params.PkgcId; 
    const query = `
      SELECT 
        pc.*,
        p.pkg_name,
        f.food_name
      FROM tbl_package_child pc
      INNER JOIN tbl_package_mast p ON pc.pkg_mast_id = p.pkg_mast_id
      INNER JOIN tbl_food f ON pc.food_id = f.food_id
      WHERE pc.pkg_child_id = $1
    `;
    const result = await client.query(query, [PkgcId]); 

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Association not found' });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching association details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    if (client) {
      await client.end();
    }
  }
});

// Update Fp by ID
app.put('/api/AFP/:PkgcId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    await client.query('BEGIN');

    const PkgcId = req.params.PkgcId;
    const formData = req.body;

    const checkQuery = `
      SELECT 1
      FROM tbl_package_child
      WHERE pkg_mast_id = $1 AND food_id = $2 AND pkg_child_id != $3
    `;

    const checkValues = [
      formData.pkgId,
      formData.foodId,
      PkgcId,
    ];

    const checkResult = await client.query(checkQuery, checkValues);

    if (checkResult.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ success: false, message: 'Selected food already exists in the package. Choose a different food.' });
    }

    const updateFpQuery = `
      UPDATE tbl_package_child
      SET pkg_mast_id = $1, food_id = $2
      WHERE pkg_child_id = $3
    `;

    const updateFpValues = [
      formData.pkgId,
      formData.foodId,
      PkgcId,
    ];

    await client.query(updateFpQuery, updateFpValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Foods updated successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating Foods:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    await client.end();
  }
});
// Customer //




//fetch Packages


app.get('/api/Boatpkg/:cat_id', async (req, res) => {
  const client = new Client(dbConfig);
  const categoryId = req.params.cat_id;

  try {
    await client.connect();

    console.log('Fetching data for category ID:', categoryId);

    const query = `
        SELECT DISTINCT 
        pm.*,
        h.*,
        sc.*,
        c.*
    FROM 
        tbl_package_mast pm
    LEFT JOIN 
        tbl_houseboat h ON pm.boat_id = h.boat_id
    LEFT JOIN 
        tbl_subcategory sc ON h.subcat_id = sc.subcat_id
    LEFT JOIN 
        tbl_category c ON sc.cat_id = c.cat_id
    WHERE 
        c.cat_id = $1;
    `;

    const result = await client.query(query, [categoryId]);
    const data = result.rows;

    // console.log('Data retrieved:', data);

    res.json({ data });
  } catch (error) {
    console.error('Error fetching details:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//Booking

app.get('/api/PackageDetails/:packageId', async (req, res) => {
  const client = new Client(dbConfig);
  const packageId = req.params.packageId;

  try {
    await client.connect();

    const query = 'SELECT * FROM tbl_package_mast WHERE pkg_mast_id = $1';
    const result = await client.query(query, [packageId]);
    const data = result.rows[0];

    res.json({ data });
  } catch (error) {
    console.error('Error fetching package details:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

app.get('/api/CheckAvailability/:packageId/:selectedDate', async (req, res) => {
  const client = new Client(dbConfig);
  const packageId = req.params.packageId;
  const selectedDate = req.params.selectedDate;

  try {
    await client.connect();

    // Assuming there is a tbl_booking_master with booking_date and booking_status columns
    const query = 'SELECT booking_status FROM tbl_booking_master WHERE pkg_mast_id = $1 AND booking_date = $2';
    const result = await client.query(query, [packageId, selectedDate]);
    
    // If there is no booking for the selected date, the package is available
    const isAvailable = result.rows.length === 0 || result.rows[0].booking_status === false;

    res.json({ available: isAvailable });
  } catch (error) {
    console.error('Error checking availability:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//payment

app.post('/api/AddCard', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();
  
    const { customer_id, cardDetails } = req.body;
    const { cardNumber, cardHolder, expDate } = cardDetails;
  
    // Check if the card number already exists
    const checkQuery = 'SELECT * FROM tbl_card WHERE card_no = $1';
    const checkResult = await client.query(checkQuery, [cardNumber]);
  
    if (checkResult.rows.length > 0) {
      // Card number already exists, return an error
      res.status(400).json({ message: 'Card number already exists' });
      return;
    }
  
    // Card number doesn't exist, proceed with the insertion
    const insertQuery = 'INSERT INTO tbl_card (customer_id, card_no, card_holder, exp_date) VALUES ($1, $2, $3, $4) RETURNING *';
    const result = await client.query(insertQuery, [customer_id, cardNumber, cardHolder, expDate]);
  
    res.json({ cardDetails: result.rows[0] });
  } catch (error) {
    console.error('Error adding card:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
  });
  


app.get('/api/GetPackageDetails', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const packageId = req.query.packageId;
    const query = `
      SELECT
        pm.*,
        c.cat_name,
        sc.subcat_name
      FROM
        tbl_package_mast pm
      JOIN
        tbl_houseboat h ON pm.boat_id = h.boat_id
      JOIN
        tbl_subcategory sc ON h.subcat_id = sc.subcat_id
      JOIN
        tbl_category c ON sc.cat_id = c.cat_id
      WHERE
        pm.pkg_mast_id = $1
    `;
    const result = await client.query(query, [packageId]);

    if (result.rows.length > 0) {
      const packageDetails = result.rows[0];
      res.json({ packageDetails });
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error fetching package details:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

app.get('/api/GetAddedCardDetails', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const userId = req.query.userId; 
    const query = 'SELECT * FROM tbl_card WHERE customer_id = $1';
    const result = await client.query(query, [userId]);

    res.json({ cardDetails: result.rows });
  } catch (error) {
    console.error('Error fetching added card details:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


app.post('/api/MakePayment', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const { booking_master_id, card_id, payment_date, payment_amount, refund_amount, payment_status } = req.body;

    const query = `
      INSERT INTO tbl_payment (booking_master_id, card_id, payment_date, payment_amount, refund_amount, payment_status)
      VALUES ($1, $2, $3, $4, $5, $6);
    `;

    await client.query(query, [booking_master_id, card_id, payment_date, payment_amount, refund_amount, payment_status]);

    res.json({ message: 'Payment successful' });
  } catch (error) {
    console.error('Error making payment:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});


//booking master and child

app.post('/api/AddBookingMaster', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const { customer_id, pkg_mast_id, booking_date, booking_status } = req.body;

    const query = `
      INSERT INTO tbl_booking_master (customer_id, pkg_mast_id, booking_date, booking_status)
      VALUES ($1, $2, $3, $4)
      RETURNING booking_master_id;
    `;

    const result = await client.query(query, [customer_id, pkg_mast_id, booking_date, booking_status]);
    const booking_master_id = result.rows[0].booking_master_id;

    res.json({ booking_master_id });
  } catch (error) {
    console.error('Error adding booking master:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

app.post('/api/AddBookingChild', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const { booking_master_id, passenger_name, age, gender } = req.body;

    const query = `
      INSERT INTO tbl_booking_child (booking_master_id, passenger_name, age, gender)
      VALUES ($1, $2, $3, $4)
      RETURNING booking_child_id;
    `;

    const result = await client.query(query, [booking_master_id, passenger_name, age, gender]);
    const booking_child_id = result.rows[0].booking_child_id;

    res.json({ booking_child_id });
  } catch (error) {
    console.error('Error adding booking child:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});



app.get('/api/knowmore/:packageId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    await client.connect();

    const packageId = req.params.packageId;
    const query = `
      SELECT pm.pkg_name, c.cat_name, h.boat_name, sc.subcat_name, pm.no_persons, pm.pkg_price,
             f.food_id, f.food_name, fc.fcat_name
      FROM tbl_package_mast pm
      JOIN tbl_houseboat h ON pm.boat_id = h.boat_id
      JOIN tbl_subcategory sc ON h.subcat_id = sc.subcat_id
      JOIN tbl_category c ON sc.cat_id = c.cat_id
      LEFT JOIN tbl_package_child pc ON pm.pkg_mast_id = pc.pkg_mast_id
      LEFT JOIN tbl_food f ON pc.food_id = f.food_id
      LEFT JOIN tbl_foodcategory fc ON f.fcat_id = fc.fcat_id
      WHERE pm.pkg_mast_id = $1;
    `;

    const result = await client.query(query, [packageId]);
    const packageDetails = result.rows[0];

    if (!packageDetails) {
      return res.status(404).json({ message: 'Package not found' });
    }

    const foodItems = result.rows
      .filter((row) => row.food_id)
      .map((row) => ({ food_id: row.food_id, food_name: row.food_name, fcat_name: row.fcat_name }));

    packageDetails.foodItems = foodItems;

    res.json(packageDetails);
  } catch (error) {
    console.error('Error fetching package details:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await client.end();
  }
});

//My bookings

app.post('/api/mybookings', async (req, res) => {
  const client = new Client(dbConfig);
  const { userId } = req.body;
  try {
    await client.connect();
    const query = `
    SELECT 
    p.*,
    bm.*, 
    pm.pkg_name, 
    array_agg(bc.passenger_name) AS passenger_names
FROM 
    tbl_payment p
INNER JOIN 
    tbl_booking_master bm ON p.booking_master_id = bm.booking_master_id
INNER JOIN 
    tbl_package_mast pm ON bm.pkg_mast_id = pm.pkg_mast_id
INNER JOIN 
    tbl_booking_child bc ON bm.booking_master_id = bc.booking_master_id
WHERE 
    bm.customer_id = $1
GROUP BY 
    bm.booking_master_id, p.payment_id, pm.pkg_name;

    `;
    const result = await client.query(query, [userId]);
    res.json(result.rows);
  } catch (err) {
    console.error('Error executing query', err);
    res.status(500).json({ error: 'An error occurred while fetching bookings' });
  } finally {
    await client.end();
  }
});   

//Submit Feedback

app.post('/api/submitFeedback', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    // Extract data from the request body
    const { customerId, paymentId, boatRating, serviceRating, comment } = req.body;

    // Connect to the database
    await client.connect();

    // Insert feedback into the database
    const query = `
      INSERT INTO tbl_feedback (customer_id, payment_id, feedback_date, boat_rating, service_rating, comment)
      VALUES ($1, $2, CURRENT_DATE, $3, $4, $5)
      RETURNING *;
    `;
    const values = [customerId,paymentId, boatRating, serviceRating, comment];
    const result = await client.query(query, values);

    // Close the database connection
    await client.end();

    res.status(201).json({ success: true, feedback: result.rows[0] });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ success: false, error: 'Error submitting feedback' });
  }
});

app.get('/api/feedback/:paymentId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    const { paymentId } = req.params;

    // Connect to the database
    await client.connect();

    // Fetch feedback from the database
    const query = `
      SELECT * FROM tbl_feedback WHERE payment_id = $1;
    `;
    const result = await client.query(query, [paymentId]);

    // Close the database connection
    await client.end();

    if (result.rows.length > 0) {
      res.status(200).json(result.rows[0]);
    } else {
      res.status(404).json({ error: 'Feedback not found' });
    }
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Error fetching feedback' });
  }
});

// API endpoint to update feedback by paymentId
app.put('/api/updateFeedback/:paymentId', async (req, res) => {
  const client = new Client(dbConfig);

  try {
    const { paymentId } = req.params;
    const { boatRating, serviceRating, comment } = req.body;

    // Connect to the database
    await client.connect();

    // Update feedback in the database
    const query = `
      UPDATE tbl_feedback 
      SET boat_rating = $1, service_rating = $2, comment = $3
      WHERE payment_id = $4
      RETURNING *;
    `;
    const values = [boatRating, serviceRating, comment, paymentId];
    const result = await client.query(query, values);

    // Close the database connection
    await client.end();

    if (result.rows.length > 0) {
      res.status(200).json({ success: true, feedback: result.rows[0] });
    } else {
      res.status(404).json({ error: 'Feedback not found' });
    }
  } catch (error) {
    console.error('Error updating feedback:', error);
    res.status(500).json({ error: 'Error updating feedback' });
  }
});

//Staff allocation
//universal declaration
const client = new Client(dbConfig);
client.connect();

// Fetch bookings
app.get('/api/bookingsaloc', async (req, res) => {
  try {
    const query = `SELECT 
    bm.*,
    bc.passenger_name
FROM 
    tbl_booking_master bm
INNER JOIN (
    SELECT 
        booking_master_id,
        passenger_name,
        ROW_NUMBER() OVER (PARTITION BY booking_master_id ORDER BY booking_child_id) AS passenger_rank
    FROM 
        tbl_booking_child
) bc ON bm.booking_master_id = bc.booking_master_id AND bc.passenger_rank = 1;

`;
    const result = await client.query(query);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Fetch staff based on role
app.get('/api/staffalloc', async (req, res) => {
  const { role } = req.query;
  try {
    const query = 'SELECT * FROM tbl_staff WHERE s_role = $1';
    const result = await client.query(query, [role]);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error(`Error fetching ${role}s:`, error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

//add staff allocation

app.post('/api/staff_allocation', async (req, res) => {
  try {
    // Extract data from request body
    const { bookingId, captainId, cookId, startDate, endDate, startTime, endTime } = req.body;

    // Check if staff members are already allocated for another booking on the same day
    const allocationQuery = `
      SELECT *
      FROM tbl_staff_alloc
      WHERE (st_date = $1 AND $2 BETWEEN st_time AND end_time)
      OR (end_date = $3 AND $4 BETWEEN st_time AND end_time)
      OR ($5 BETWEEN st_date AND end_date)
      OR ($6 BETWEEN st_date AND end_date)
    `;
    const allocationValues = [startDate, startTime, endDate, endTime, startDate, endDate];
    const allocationResult = await client.query(allocationQuery, allocationValues);

    if (allocationResult.rows.length > 0) {
      // Staff member is already allocated for another booking on the same day
      return res.status(400).json({ success: false, message: 'Staff member is already allocated for another booking on the same day.' });
    }

    // Check if multiple staff members are allocated to the same booking
    const duplicateQuery = `
      SELECT *
      FROM tbl_staff_alloc
      WHERE booking_master_id = $1
    `;
    const duplicateResult = await client.query(duplicateQuery, [bookingId]);

    if (duplicateResult.rows.length > 0) {
      // Multiple staff members are already allocated to the same booking
      return res.status(400).json({ success: false, message: 'The booking is already allocated to other staff members.' });
    }

    // Insert staff allocation data into the database
    const insertQuery = `
      INSERT INTO tbl_staff_alloc (Captain_id, Cook_id, booking_master_id, st_date, end_date, st_time, end_time, alloc_status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `;
    const insertValues = [captainId, cookId, bookingId, startDate, endDate, startTime, endTime, true];
    await client.query(insertQuery, insertValues);

    return res.status(200).json({ success: true, message: 'Staff allocated successfully.' });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ success: false, message: 'An error occurred. Please try again later.' });
  }
});

//view allocations
app.get('/api/staff_allocations_view', async (req, res) => {
  try {
    const query = `
      SELECT 
        sa.Stalloc_id,
        s1.s_fname AS captain_fname,
        s2.s_fname AS cook_fname,
        ARRAY_AGG(bc.passenger_name) AS passenger_names,
        sa.st_date,
        sa.end_date,
        sa.st_time,
        sa.end_time,
        sa.alloc_status
      FROM 
        tbl_staff_alloc sa
      LEFT JOIN 
        tbl_staff s1 ON sa.Captain_id = s1.staff_id
      LEFT JOIN 
        tbl_staff s2 ON sa.Cook_id = s2.staff_id
      LEFT JOIN 
        tbl_booking_child bc ON sa.booking_master_id = bc.booking_master_id
      GROUP BY 
        sa.Stalloc_id, s1.s_fname, s2.s_fname, sa.st_date, sa.end_date, sa.st_time, sa.end_time, sa.alloc_status;
    `;
    
    const result = await client.query(query);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching staff allocations:', error);
    res.status(500).json({ success: false, message: 'An error occurred while fetching staff allocations.' });
  }
});

// Fetch staff allocation details by ID
app.get('/api/staffallocation_dtls/:allocationId', async (req, res) => {
  const allocationId = req.params.allocationId; // Use allocationId instead of id
  try {
    const query = 'SELECT * FROM tbl_staff_alloc WHERE Stalloc_id = $1';
    const result = await client.query(query, [allocationId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Allocation not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching allocation details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// Update staff allocation details
app.put('/api/staffallocation_update/:allocationId', async (req, res) => {
  const allocationId = req.params.allocationId; // Change req.params.id to req.params.allocationId

  try {
    const { bookingId, captainId, cookId, startDate, endDate, startTime, endTime, status } = req.body;

    // Update staff allocation data in the database
    const updateQuery = `
      UPDATE tbl_staff_alloc
      SET Captain_id = $1,
          Cook_id = $2,
          booking_master_id = $3,
          st_date = $4,
          end_date = $5,
          st_time = $6,
          end_time = $7,
          alloc_status = $8
      WHERE Stalloc_id = $9
    `;
    const updateValues = [captainId, cookId, bookingId, startDate, endDate, startTime, endTime, status, allocationId];
    await client.query(updateQuery, updateValues);

    return res.status(200).json({ success: true, message: 'Staff allocation updated successfully' });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ success: false, message: 'An error occurred. Please try again later.' });
  }
});

//admin view bookings (active)

app.get('/api/viewbookings', async (req, res) => {
  try {
    const query = `
    SELECT 
    p.*, 
    bm.*,
    string_agg(pc.passenger_name, ',') AS passenger_names,
    pm.*,
    hb.*,
    sc.*,
    c.*
FROM 
    tbl_payment p
JOIN 
    tbl_booking_master bm ON p.booking_master_id = bm.booking_master_id
LEFT JOIN 
    tbl_booking_child pc ON bm.booking_master_id = pc.booking_master_id
LEFT JOIN
    tbl_package_mast pm ON bm.pkg_mast_id = pm.pkg_mast_id
LEFT JOIN
    tbl_houseboat hb ON pm.boat_id = hb.boat_id
LEFT JOIN
    tbl_subcategory sc ON hb.subcat_id = sc.subcat_id
LEFT JOIN
    tbl_category c ON sc.cat_id = c.cat_id
WHERE 
    p.payment_status = true
GROUP BY 
    p.payment_id, 
    bm.booking_master_id,
    pm.pkg_mast_id,
    hb.boat_id,
    sc.subcat_id,
    c.cat_id;

  `;
  

    const result = await client.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching booking data:', error);
    res.status(500).json({ error: 'An error occurred while fetching booking data' });
  }
});

//admin view bookings (cancelled)

app.get('/api/viewcbookings', async (req, res) => {
  try {
    const query = `
    SELECT 
    p.*, 
    bm.*,
    string_agg(pc.passenger_name, ',') AS passenger_names,
    pm.*,
    hb.*,
    sc.*,
    c.*
FROM 
    tbl_payment p
JOIN 
    tbl_booking_master bm ON p.booking_master_id = bm.booking_master_id
LEFT JOIN 
    tbl_booking_child pc ON bm.booking_master_id = pc.booking_master_id
LEFT JOIN
    tbl_package_mast pm ON bm.pkg_mast_id = pm.pkg_mast_id
LEFT JOIN
    tbl_houseboat hb ON pm.boat_id = hb.boat_id
LEFT JOIN
    tbl_subcategory sc ON hb.subcat_id = sc.subcat_id
LEFT JOIN
    tbl_category c ON sc.cat_id = c.cat_id
WHERE 
    p.payment_status = false
GROUP BY 
    p.payment_id, 
    bm.booking_master_id,
    pm.pkg_mast_id,
    hb.boat_id,
    sc.subcat_id,
    c.cat_id;

  `;
  

    const result = await client.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching booking data:', error);
    res.status(500).json({ error: 'An error occurred while fetching booking data' });
  }
});

//cancel booking

app.post('/api/cancelBooking/:bookingId', async (req, res) => {
  const { bookingId } = req.params;
  const { paymentId } = req.body;

  try {
    // Fetch booking details from the database
    const bookingQuery = 'SELECT * FROM tbl_booking_master WHERE booking_master_id = $1';
    const bookingResult = await client.query(bookingQuery, [bookingId]);
    const booking = bookingResult.rows[0];
    
// Fetch booking details from the database
const bookingDate = new Date(booking.booking_date);
const currentDate = new Date();
const daysDifference = Math.ceil((bookingDate - currentDate) / (1000 * 3600 * 24));

    let refundPercentage = 0;
    if (daysDifference >= 15) {
      refundPercentage = 100;
    } else if (daysDifference >= 7) {
      refundPercentage = 75;
    } else if (daysDifference >= 5) {
      refundPercentage = 50;
    } else if (daysDifference >= 3) {
      refundPercentage = 25;
    }

    // Fetch payment details
    const paymentQuery = 'SELECT * FROM tbl_payment WHERE payment_id = $1';
    const paymentResult = await client.query(paymentQuery, [paymentId]);
    const payment = paymentResult.rows[0];


    // Calculate refund amount
    const paymentAmount = payment.payment_amount;
    const refundAmount = (refundPercentage / 100) * paymentAmount;

    // Update database tables
    const updatePaymentQuery = 'UPDATE tbl_payment SET payment_status = false, refund_amount = $1 WHERE payment_id = $2';
    await client.query(updatePaymentQuery, [refundAmount, paymentId]);

    const updateBookingQuery = 'UPDATE tbl_booking_master SET booking_status = false WHERE booking_master_id = $1';
    await client.query(updateBookingQuery, [bookingId]);

    const updateAllocQuery = 'UPDATE tbl_staff_alloc SET alloc_status = false WHERE booking_master_id = $1';
    await client.query(updateAllocQuery, [bookingId]);

    res.status(200).json({ message: 'Booking cancelled successfully', refundAmount });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

//view Refund 

app.get('/api/getRefundAmount/:paymentId', async (req, res) => {
  const { paymentId } = req.params;
  try {
    const query = 'SELECT refund_amount FROM tbl_payment WHERE payment_id = $1';
    const { rows } = await client.query(query, [paymentId]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Refund amount not found' });
    }
    res.json({ refund_amount: rows[0].refund_amount });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});


//Bill

app.get('/api/bill/:paymentId', async (req, res) => {
  const client = new Client(dbConfig);
  await client.connect();

  try {
    const { paymentId } = req.params;
    const query = `
    SELECT 
    p.*,
    bm.*,
    pm.*,
    hb.*,
    sc.*,
    c.*,
    bc.*,
    captain.s_fname AS captain_name,
    captain.s_phone AS captain_no,
    cook.s_fname AS cook_name,
    cook.s_phone AS cook_no

FROM 
    tbl_payment p
JOIN 
    tbl_booking_master bm ON p.booking_master_id = bm.booking_master_id
JOIN 
    tbl_package_mast pm ON bm.pkg_mast_id = pm.pkg_mast_id
JOIN 
    tbl_houseboat hb ON pm.boat_id = hb.boat_id
JOIN 
    tbl_subcategory sc ON hb.subcat_id = sc.subcat_id
JOIN 
    tbl_category c ON sc.cat_id = c.cat_id
LEFT JOIN 
    tbl_booking_child bc ON bm.booking_master_id = bc.booking_master_id
LEFT JOIN 
    tbl_staff_alloc sa ON bm.booking_master_id = sa.booking_master_id
LEFT JOIN 
    tbl_staff captain ON sa.captain_id = captain.staff_id
LEFT JOIN 
    tbl_staff cook ON sa.cook_id = cook.staff_id
WHERE 
    p.payment_id = $1;
    `;
    const result = await client.query(query, [paymentId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    const billDetails = result.rows[0];
    
    // Extract booking child details
    const bookingChildDetails = {
      passengerDetails: result.rows.map(row => ({
        passenger_name: row.passenger_name,
        age: row.age,
        gender: row.gender
      }))
    };

    res.json({ billDetails, bookingChildDetails });
  } catch (error) {
    console.error('Error fetching bill details:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    await client.end();
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

