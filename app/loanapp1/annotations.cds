using LoanService as service from '../../srv/loan-service';


annotate service.Loans with @(
    UI.LineItem                 : [
        {
            $Type: 'UI.DataField',
            Value: ID,
            Label: '{i18n>LoanId}',
        },
        {
            $Type: 'UI.DataField',
            Value: member.name,
            Label: '{i18n>MemberName}',
        },
        {
            $Type: 'UI.DataField',
            Value: loanDate,
            Label: '{i18n>LoanDate}',
        },
        {
            $Type: 'UI.DataField',
            Value: dueDate,
            Label: '{i18n>DueDate}',
        },
        {
            $Type : 'UI.DataFieldForAnnotation',
            Target: '@UI.DataPoint#returnProgress',
            Label : '{i18n>ReturnProgress}',
        },
    ],
    UI.DataPoint #returnProgress: {
        Value                 : returnProgress,
        Visualization         : #Progress,
        TargetValue           : 100,
        CriticalityCalculation: {
            ImprovementDirection   : #Maximize,
            DeviationRangeLowValue : 0,
            // Red below this
            ToleranceRangeLowValue : 20,
            // Yellow between 20–99
            ToleranceRangeHighValue: 99,
            // Still yellow until 99
            DeviationRangeHighValue: 100 // Green at 100
        }
    },
    UI.SelectionFields : [
        member.name,
        ID,
    ],
    UI.HeaderFacets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Loan Info',
            ID : 'LoanInfo',
            Target : '@UI.FieldGroup#LoanInfo',
        },
    ],
    UI.FieldGroup #LoanInfo : {
        $Type : 'UI.FieldGroupType',
        Data : [
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Loan Items',
            ID : 'LoanItems',
            Target : 'items/@UI.LineItem#LoanItems',
        },
    ],
    UI.HeaderInfo : {
        TypeName : 'Loan',
        TypeNamePlural : 'Loans',
        Title : {
            $Type : 'UI.DataField',
            Value : ID,
        },
    },
);
annotate service.Members with {
    name @Common.Label : 'member/name'
};

annotate service.Loans with {
    member @Common.Label : 'member_ID'
};

annotate service.Loans with {
    ID @Common.Label : 'ID'
};

annotate service.LoanItems with @(
    UI.LineItem #LoanItems : [
        {
            $Type : 'UI.DataField',
            Value : book.title,
            Label : 'Title',
        },
        {
            $Type : 'UI.DataField',
            Value : book.author.name,
            Label : 'Author',
        },
        {
            $Type : 'UI.DataField',
            Value : returnDate,
            Label : 'Return Date',
        },
        {
            $Type : 'UI.DataField',
            Value : book.genre,
            Label : 'genre',
        },
    ],
    UI.HeaderInfo : {
        TypeName : 'Loan Item',
        TypeNamePlural : 'Loan Items',
        Title : {
            $Type : 'UI.DataField',
            Value : ID,
        },
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Loan Item Info',
            ID : 'LoanItemInfo',
            Target : '@UI.FieldGroup#LoanItemInfo',
        },
    ],
    UI.FieldGroup #LoanItemInfo : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : book_ID,
                Label : 'book_ID',
            },
            {
                $Type : 'UI.DataField',
                Value : loan_ID,
                Label : 'loan_ID',
            },
            {
                $Type : 'UI.DataField',
                Value : returnDate,
                Label : 'returnDate',
            },
            {
                $Type : 'UI.DataField',
                Value : book.genre,
                Label : 'genre',
            },
            {
                $Type : 'UI.DataField',
                Value : book.title,
                Label : 'title',
            },
            {
                $Type : 'UI.DataField',
                Value : book.ID,
                Label : 'ID',
            },
            {
                $Type : 'UI.DataField',
                Value : book.author.name,
                Label : 'name',
            },
            {
                $Type : 'UI.DataField',
                Value : loan.member.name,
            },
        ],
    },
);

