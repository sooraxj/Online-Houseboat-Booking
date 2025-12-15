const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const port = 3001;

// Replace with your PostgreSQL connection details
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'cycle-rental',
  password: 'password',
  port: 5432,
});

app.use(bodyParser.json());

// Allow requests from any origin
const corsOptions = {
  origin: '*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

app.post('/api/addStaff', async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const formData = req.body;

    // Insert into tbl_login
    const loginQuery = 'INSERT INTO tbl_login(email, phno,password,login_type,login_status) VALUES($1, $2,$3,$4,$5)';
    const loginValues = [
      formData.email,
      formData.phoneNumber,
      formData.password='aalla',
      formData.login_type='s',
      formData.login_status='a'
    ];

    await client.query(loginQuery, loginValues);

    // Insert into tbl_staff
    const staffQuery = 'INSERT INTO tbl_staff(s_fname, s_mname, s_lname, s_dist, s_pin, s_street, s_hno, s_state, s_dob) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)';
    const staffValues = [
      formData.firstName, 
      formData.middlename,
      formData.lastName,
      formData.district,
      formData.pin,
      formData.street,
      formData.hno,
      formData.state,
      formData.dob
      
    ];

    await client.query(staffQuery, staffValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Data inserted successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error inserting data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    // Check if the provided username and password match a user in the database
    const result = await pool.query('SELECT * FROM tbl_login WHERE email = $1 AND password = $2', [username, password]);

    if (result.rows.length > 0) {
      res.json({ success: true, message: 'Login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Login failed' });
    }
  } catch (error) {
    console.error('Error executing SQL query:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

app.post('/api/addCustomer', async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const formData = req.body;

    // Insert into login table first
    const loginQuery = 'INSERT INTO tbl_login(email,phno,password,login_type,login_status) VALUES($1, $2,$3,$4,$5) RETURNING login_id';
    const loginValues = [formData.email, formData.phoneNumber,formData.password,formData.login_type='s',
    formData.login_status='a'];

    const loginResult = await client.query(loginQuery, loginValues);

    const loginId = loginResult.rows[0].login_id;

    // Now insert into customer table with the login_id as a foreign key
    const customerQuery = 'INSERT INTO tbl_customer(login_id,c_fname, c_mname, c_lname ) VALUES($1, $2, $3, $4)';
    const customerValues = [
      loginId,
      formData.firstName,
      formData.middleName,
      formData.lastName,
      
    ];

    await client.query(customerQuery, customerValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Data inserted successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error inserting data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});


app.post('/api/addPackage', async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const formData = req.body;

    // Insert into your package table (modify the table/column names accordingly)
    const packageQuery = 'INSERT INTO tbl_package(p_name, duration, price, description) VALUES($1, $2, $3, $4)';
    const packageValues = [
      formData.name,
      formData.duration,
      formData.price,
      formData.description,
    ];

    await client.query(packageQuery, packageValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Package added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error adding package:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.get('/api/viewPackage', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_package');
    const packageData = result.rows;

    res.status(200).json({ success: true, data: packageData });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});


app.get('/api/viewCategory', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_category');
    const categoryData = result.rows;

    res.status(200).json({ success: true, data: categoryData });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.get('/api/viewSubCat', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_subcategory');
    const subCatData = result.rows;

    res.status(200).json({ success: true, data: subCatData });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.get('/api/viewStaff', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_staff');
    const staffData = result.rows;

    res.status(200).json({ success: true, data: staffData });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.post('/api/addCycle', async (req, res) => {
  const client = await pool.connect();

  try {
    const { hub_id, date } = req.body;

    // Insert data into tbl_cycle
    const insertQuery = `
      INSERT INTO tbl_cycle (hub_id, date)
      VALUES ($1, $2)
      RETURNING cycle_id;`;

    const result = await client.query(insertQuery, [hub_id, date]);
    const insertedCycleId = result.rows[0].cycle_id;

    res.status(200).json({ success: true, cycle_id: insertedCycleId });
  } catch (error) {
    console.error('Error inserting data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.post('/api/addCategory', async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const formData = req.body;

    // Insert into your category table (modify the table/column names accordingly)
    const categoryQuery = 'INSERT INTO tbl_category(category_name, category_description) VALUES($1, $2)';
    const categoryValues = [
      formData.category_name,
      formData.category_description,
    ];

    await client.query(categoryQuery, categoryValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Category added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error adding category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.post('/api/addSubCat', async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const formData = req.body;

    // Insert into your category table (modify the table/column names accordingly)
    const subCatQuery = 'INSERT INTO tbl_subcategory(subcat_name, subcat_description) VALUES($1, $2)';
    const subCatValues = [
      formData.subcat_name,
      formData.subcat_description,
    ];

    await client.query(subCatQuery, subCatValues);

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Category added successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error adding category:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});


app.get('/api/getPackage/:package_id', async (req, res) => {
  const { package_id } = req.params;

  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_package WHERE package_id = $1', [package_id]);

    if (result.rows.length > 0) {
      const packageData = result.rows[0];
      res.status(200).json({ success: true, data: packageData });
    } else {
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});

app.get('/api/getCategory/:category_id', async (req, res) => {
  const { category_id } = req.params;

  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_category WHERE category_id = $1', [category_id]);

    if (result.rows.length > 0) {
      const categoryData = result.rows[0];
      res.status(200).json({ success: true, data: categoryData });
    } else {
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.get('/api/getSubCat/:subcat_id', async (req, res) => {
  const { subcat_id } = req.params;

  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_subcategory WHERE subcat_id = $1', [subcat_id]);

    if (result.rows.length > 0) {
      const subCatData = result.rows[0];
      res.status(200).json({ success: true, data: subCatData });
    } else {
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.get('/api/getStaff/:staff_id', async (req, res) => {
  const { staff_id } = req.params;

  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM tbl_staff WHERE staff_id = $1', [staff_id]);

    if (result.rows.length > 0) {
      const staffData = result.rows[0];
      res.status(200).json({ success: true, data: staffData });
    } else {
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.put('/api/updatePackage/:package_id', async (req, res) => {
  const packageId = parseInt(req.params.package_id);
  const updatedPackage = req.body;

  const client = await pool.connect();

  try {
    // Check if the package exists
    const checkResult = await client.query('SELECT * FROM tbl_package WHERE package_id = $1', [packageId]);

    if (checkResult.rows.length > 0) {
      // Package exists, proceed with the update
      const updateResult = await client.query(
        'UPDATE tbl_package SET p_name = $1, duration = $2, price = $3, description = $4 WHERE package_id = $5',
        [updatedPackage.p_name, updatedPackage.duration, updatedPackage.price, updatedPackage.description, packageId]
      );

      if (updateResult.rowCount > 0) {
        res.json({ success: true, message: 'Package updated successfully' });
      } else {
        res.status(500).json({ success: false, message: 'Error updating package' });
      }
    } else {
      // Package not found
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error updating package:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});

app.put('/api/updateCategory/:category_id', async (req, res) => {
  const categoryId = parseInt(req.params.category_id);
  const updatedCategory = req.body;

  const client = await pool.connect();

  try {
    // Check if the package exists
    const checkResult = await client.query('SELECT * FROM tbl_category WHERE category_id = $1', [categoryId]);

    if (checkResult.rows.length > 0) {
      // Package exists, proceed with the update
      const updateResult = await client.query(
        'UPDATE tbl_category SET category_name = $1, category_description = $2 WHERE category_id = $3',
        [updatedCategory.category_name, updatedCategory.category_description, categoryId]
      );

      if (updateResult.rowCount > 0) {
        res.json({ success: true, message: 'Package updated successfully' });
      } else {
        res.status(500).json({ success: false, message: 'Error updating package' });
      }
    } else {
      // Package not found
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error updating package:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.put('/api/updateSubCat/:subcat_id', async (req, res) => {
  const subCatId = parseInt(req.params.subcat_id);
  const updatedSubCat = req.body;

  const client = await pool.connect();

  try {
    // Check if the package exists
    const checkResult = await client.query('SELECT * FROM tbl_subcategory WHERE subcat_id = $1', [subCatId]);

    if (checkResult.rows.length > 0) {
      // Package exists, proceed with the update
      const updateResult = await client.query(
        'UPDATE tbl_subcategory SET subcat_name = $1, subcat_description = $2 WHERE subcat_id = $3',
        [updatedSubCat.subcat_name, updatedSubCat.subcat_description, subCatId]
      );

      if (updateResult.rowCount > 0) {
        res.json({ success: true, message: 'Package updated successfully' });
      } else {
        res.status(500).json({ success: false, message: 'Error updating package' });
      }
    } else {
      // Package not found
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error updating package:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.put('/api/updateStaff/:staff_id', async (req, res) => {
  const staffId = parseInt(req.params.staff_id);
  const updatedStaff = req.body;

  const client = await pool.connect();

  try {
    // Check if the package exists
    const checkResult = await client.query('SELECT * FROM tbl_staff WHERE staff_id = $1', [staffId]);

    if (checkResult.rows.length > 0) {
      // Package exists, proceed with the update
      const updateResult = await client.query(
        'UPDATE tbl_staff SET s_fname = $1,s_mname= $2,s_lname= $3,s_gender = $4,s_state=$5,s_dist=$6,s_street=$7,s_pin=$8,s_hno=$9,s_dob=$10  WHERE staff_id = $11',
        [updatedStaff.s_fname, updatedStaff.s_mname,updatedStaff.s_lname,updatedStaff.s_gender,updatedStaff.s_state,updatedStaff.s_dist,updatedStaff.s_street,updatedStaff.s_pin,updatedStaff.s_hno,updatedStaff.s_dob,staffId]
      );

      if (updateResult.rowCount > 0) {
        res.json({ success: true, message: 'Package updated successfully' });
      } else {
        res.status(500).json({ success: false, message: 'Error updating package' });
      }
    } else {
      // Package not found
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error('Error updating package:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
// Start the Express server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});




// Assuming you have a dedicated endpoint for fetching the staff count
app.get('/api/getStaffCount', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT COUNT(*) FROM tbl_staff');
    const staffCount = result.rows[0].count;

    res.status(200).json({ success: true, data: staffCount });
  } catch (error) {
    console.error('Error fetching staff count:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});

app.get('/api/getCycleCount', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT COUNT(*) FROM tbl_cycle');
    const cycleCount = result.rows[0].count;

    res.status(200).json({ success: true, data: cycleCount });
  } catch (error) {
    console.error('Error fetching cycle count:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});
app.get('/api/getHubCount', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT COUNT(*) FROM tbl_cycle_hub');
    const hubCount = result.rows[0].count;

    res.status(200).json({ success: true, data: hubCount });
  } catch (error) {
    console.error('Error fetching staff count:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});

app.get('/api/getUserCount', async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT COUNT(*) FROM tbl_customer');
    const userCount = result.rows[0].count;

    res.status(200).json({ success: true, data: userCount });
  } catch (error) {
    console.error('Error fetching user count:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  } finally {
    client.release();
  }
});