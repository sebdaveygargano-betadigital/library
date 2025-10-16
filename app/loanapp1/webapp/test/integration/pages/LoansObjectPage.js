sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'loanapp1',
            componentId: 'LoansObjectPage',
            contextPath: '/Loans'
        },
        CustomPageDefinitions
    );
});