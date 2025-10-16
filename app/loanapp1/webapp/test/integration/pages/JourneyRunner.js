sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"loanapp1/test/integration/pages/LoansList",
	"loanapp1/test/integration/pages/LoansObjectPage",
	"loanapp1/test/integration/pages/LoanItemsObjectPage"
], function (JourneyRunner, LoansList, LoansObjectPage, LoanItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('loanapp1') + '/test/flp.html#app-preview',
        pages: {
			onTheLoansList: LoansList,
			onTheLoansObjectPage: LoansObjectPage,
			onTheLoanItemsObjectPage: LoanItemsObjectPage
        },
        async: true
    });

    return runner;
});

