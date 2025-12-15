-- Create ENUM type
CREATE TYPE UserType AS ENUM ('Admin', 'Staff', 'Customer');



-- Table 1: tbl_Login
CREATE TABLE tbl_login (
    username VARCHAR(30) PRIMARY KEY,
    login_password VARCHAR(100) NOT NULL,
    login_type UserType NOT NULL,
    login_status BOOLEAN NOT NULL
);

-- Table 2: tbl_Staff
CREATE TABLE tbl_staff (
    staff_id SERIAL PRIMARY KEY,
    username VARCHAR(30) REFERENCES tbl_login(username),
    s_fname VARCHAR(10) NOT NULL,
    s_mname VARCHAR(10),
    s_lname VARCHAR(10),
    s_role VARCHAR(10) NOT NULL,
    s_city VARCHAR(20) NOT NULL,
    s_dist VARCHAR(20) NOT NULL,
    s_pin NUMERIC(6) NOT NULL,
    s_state VARCHAR(20) NOT NULL,
    s_street VARCHAR(20) NOT NULL,
    s_phone NUMERIC(10) NOT NULL UNIQUE,
    s_gender VARCHAR(1) NOT NULL,
    s_dob DATE NOT NULL,
    s_join DATE NOT NULL,
    s_Experience VARCHAR(2) NOT NULL,
    s_status BOOLEAN NOT NULL
);

-- Table 3: tbl_Customer
CREATE TABLE tbl_customer (
    customer_id SERIAL PRIMARY KEY,
    username VARCHAR(30) REFERENCES tbl_login(username),
    c_fname VARCHAR(10) NOT NULL,
    c_mname VARCHAR(10),
    c_lname VARCHAR(10),
    c_city VARCHAR(20) NOT NULL,
    c_state VARCHAR(20) NOT NULL,
    c_dist VARCHAR(20) NOT NULL,
    c_pin NUMERIC(6) NOT NULL,
    c_street VARCHAR(20) NOT NULL,
    c_phone NUMERIC(10) NOT NULL UNIQUE,
    c_dob DATE NOT NULL,
    c_gender VARCHAR(1) NOT NULL,
    c_reg DATE NOT NULL,
    c_status BOOLEAN NOT NULL
);

-- Table 4: tbl_Category
CREATE TABLE tbl_category (
    cat_id SERIAL PRIMARY KEY,
    cat_name VARCHAR(15) NOT NULL UNIQUE,
    cat_desc VARCHAR(100) NOT NULL,
    cat_status BOOLEAN NOT NULL
);

-- Table 5: tbl_Subcategory
CREATE TABLE tbl_subcategory (
    subcat_id SERIAL PRIMARY KEY,
    cat_id INT REFERENCES tbl_category(cat_id),
    subcat_name VARCHAR(20) NOT NULL,
    subcat_desc VARCHAR(100) NOT NULL,
    subcat_status BOOLEAN NOT NULL
);

-- Table 6: tbl_Houseboat
CREATE TABLE tbl_houseboat (
    boat_id SERIAL PRIMARY KEY,
    subcat_id INT REFERENCES tbl_subcategory(subcat_id),
    boat_name VARCHAR(30) NOT NULL UNIQUE,
    boat_reg_no VARCHAR(20) NOT NULL,
    boat_status BOOLEAN NOT NULL
);

-- Table 7: tbl_Foodcategory
CREATE TABLE tbl_foodcategory (
    fcat_id SERIAL PRIMARY KEY,
    fcat_name VARCHAR(20) NOT NULL UNIQUE,
    fcat_desc VARCHAR(100) NOT NULL,
    fcat_status BOOLEAN NOT NULL
);

-- Table 8: tbl_Food
CREATE TABLE tbl_food (
    food_id SERIAL PRIMARY KEY,
    fcat_id INT REFERENCES tbl_foodcategory(fcat_id),
    food_name VARCHAR(20) NOT NULL,
    food_desc VARCHAR(100) NOT NULL,
    food_status BOOLEAN NOT NULL
);

-- Table 9: tbl_Package_mast
CREATE TABLE tbl_package_mast (
    pkg_mast_id SERIAL PRIMARY KEY,
    boat_id INT REFERENCES tbl_houseboat(boat_id),
    pkg_name VARCHAR(20) NOT NULL,
    no_persons VARCHAR(20) NOT NULL,
    pkg_price NUMERIC(5) NOT NULL,
    pkg_desc VARCHAR(150) NOT NULL,
    pkg_image BYTEA,
    pkg_status BOOLEAN NOT NULL
);


-- Table 10: tbl_Package_child
CREATE TABLE tbl_package_child (
    pkg_child_id SERIAL PRIMARY KEY,
    pkg_mast_id INT REFERENCES tbl_package_mast(pkg_mast_id),
    food_id INT REFERENCES tbl_food(food_id)
);

-- Table 11: tbl_Booking_master
CREATE TABLE tbl_booking_master (
    booking_master_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES tbl_customer(customer_id),
    pkg_mast_id INT REFERENCES tbl_package_mast(pkg_mast_id),
    booking_date DATE NOT NULL,
    booking_status BOOLEAN NOT NULL
);

-- Table 12: tbl_Booking_child
CREATE TABLE tbl_booking_child (
    booking_child_id SERIAL PRIMARY KEY,
    booking_master_id INT REFERENCES tbl_booking_master(booking_master_id),
    passenger_name VARCHAR(20) NOT NULL,
    age NUMERIC(2) NOT NULL,
    gender VARCHAR(1) NOT NULL
);

-- Table 13: tbl_Staff_alloc
CREATE TABLE tbl_staff_alloc (
    stalloc_id SERIAL PRIMARY KEY,
    captain_id INT REFERENCES tbl_staff(staff_id),
    cook_id INT REFERENCES tbl_staff(staff_id),
    booking_master_id INT REFERENCES tbl_booking_master(booking_master_id),
    st_date DATE NOT NULL,
    end_date DATE NOT NULL,
    st_time TIME NOT NULL,
    end_time TIME NOT NULL,
    alloc_status BOOLEAN NOT NULL
);
    

-- Table 14: tbl_Card
CREATE TABLE tbl_card (
    card_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES tbl_customer(customer_id),
    card_no NUMERIC(20) NOT NULL,
    card_holder VARCHAR(20) NOT NULL,
    exp_date VARCHAR(7) NOT NULL
);

-- Table 15: tbl_Payment
CREATE TABLE tbl_payment (
    payment_id SERIAL PRIMARY KEY,
    booking_master_id INT REFERENCES tbl_booking_master(booking_master_id),
    card_id INT REFERENCES tbl_card(card_id),
    payment_date DATE NOT NULL,
    payment_amount NUMERIC(5) NOT NULL,
    refund_amount NUMERIC(5) NOT NULL,
    payment_status BOOLEAN NOT NULL
);
    
-- Table 16: tbl_Feedback
CREATE TABLE tbl_feedback (
    feedback_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES tbl_customer(customer_id),
    payment_id INT REFERENCES tbl_payment(payment_id),
    feedback_date DATE NOT NULL,
    boat_rating NUMERIC(1) NOT NULL,
    service_rating NUMERIC(1) NOT NULL,
    comment VARCHAR(100) NOT NULL,
    replay VARCHAR(100)
);
