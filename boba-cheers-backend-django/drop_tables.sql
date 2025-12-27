-- SQL script to drop all tables
-- Run this: psql -U aditya -h localhost -p 5432 -d boba -f drop_tables.sql

DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO aditya;


