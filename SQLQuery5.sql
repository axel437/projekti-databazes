-- 1. Krijo llogarine e re per Windows-in
CREATE LOGIN DevAksel WITH PASSWORD = 'Pass123!', CHECK_POLICY = OFF;
GO

-- 2. Beje kete llogari zot te serverit (sysadmin)
ALTER SERVER ROLE sysadmin ADD MEMBER DevAksel;
GO

-- 3. Jepi leje mbi databazen tende
USE SistemiHR;
GO
CREATE USER DevAksel_User FOR LOGIN DevAksel;
ALTER ROLE db_owner ADD MEMBER DevAksel_User;
GO