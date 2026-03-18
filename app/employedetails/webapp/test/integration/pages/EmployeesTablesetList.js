sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.emp.employedetails',
            componentId: 'EmployeesTablesetList',
            contextPath: '/EmployeesTableset'
        },
        CustomPageDefinitions
    );
});