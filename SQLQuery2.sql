USE SistemiHR;
GO

-- 1. Kontrollojmë dhe fshijmë procedurën e vjetër nëse ekziston
IF OBJECT_ID('dbo.sp_KrijoAksesPerdoruesi', 'P') IS NOT NULL
    DROP PROCEDURE dbo.sp_KrijoAksesPerdoruesi;
GO

-- 2. Krijimi i procedurës së re
CREATE PROCEDURE dbo.sp_KrijoAksesPerdoruesi
    @Username NVARCHAR(50),
    @Password NVARCHAR(50),
    @Roli NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @SQL NVARCHAR(MAX);

    BEGIN TRY
        -- Krijimi i Login-it (Nivel Serveri)
        SET @SQL = 'CREATE LOGIN ' + QUOTENAME(@Username) + ' WITH PASSWORD = ''' + @Password + '''';
        EXEC sp_executesql @SQL;

        -- Krijimi i User-it (Nivel Databaze)
        SET @SQL = 'CREATE USER ' + QUOTENAME(@Username) + ' FOR LOGIN ' + QUOTENAME(@Username);
        EXEC sp_executesql @SQL;

        -- DCL: GRANT dhe REVOKE bazuar te roli
        IF @Roli = 'intern'
        BEGIN
            -- I japim te drejte vetem per SELECT dhe INSERT te tabela Punonjesit
            SET @SQL = 'GRANT SELECT, INSERT ON dbo.Punonjesit TO ' + QUOTENAME(@Username);
            EXEC sp_executesql @SQL;
            
            -- I bllokojme rreptesisht fshirjen (DENY)
            SET @SQL = 'DENY DELETE ON dbo.Punonjesit TO ' + QUOTENAME(@Username);
            EXEC sp_executesql @SQL;
        END

        PRINT 'Sukses: Perdoruesi u krijua me rregullat DCL.';
    END TRY
    BEGIN CATCH
        SELECT ERROR_MESSAGE() AS Gabimi;
    END CATCH
END;
GO