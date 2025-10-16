sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'loanapp1',
            componentId: 'LoansList',
            contextPath: '/Loans'
        },
        CustomPageDefinitions
    );
});