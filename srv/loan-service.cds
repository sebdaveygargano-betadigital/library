using library as db from '../db/schema';

service LoanService @(path: '/LoanService') {
    entity LoanItems as projection on db.LoanItems;

    entity Loans     as
        projection on db.Loans {
            *,
            virtual cast(
                null as Integer
            ) as returnProgress
        };

    @readonly
    entity Members   as projection on db.Members;

    @readonly
    entity Books     as
        projection on db.Books {
            *,
        };

    @readonly
    entity Authors   as projection on db.Authors;

    action createLoanFromPDF(file: LargeBinary)  returns Loans;

    action createLoanFromJSON(file: LargeBinary) returns Loans;


}
