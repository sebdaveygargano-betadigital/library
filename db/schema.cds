namespace library;

using {managed} from '@sap/cds/common';

type idString : String(20);

entity Members : managed {
    key ID    : idString;
        name  : String(80);
        loans : Association to many Loans
                    on loans.member = $self

}

entity Loans : managed {
    key ID       : idString;
        member   : Association to one Members;
        loanDate : DateTime;
        dueDate  : DateTime;
        items    : Composition of many LoanItems
                       on items.loan = $self;

}

entity LoanItems {
    key ID         : idString;
        loan       : Association to Loans;
        book       : Association to Books;
        returnDate : DateTime;

}

entity Books {
    key ID     : idString;
        genre  : String(15);
        author : Association to one Authors;
        title  : String(80);
}

entity Authors {
    key ID    : idString;
        name  : String(60);
        works : Association to many Books
                    on works.author = $self;
}
