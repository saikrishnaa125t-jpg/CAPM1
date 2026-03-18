sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/emp/employedetails/test/integration/pages/EmployeesTablesetList",
	"com/emp/employedetails/test/integration/pages/EmployeesTablesetObjectPage"
], function (JourneyRunner, EmployeesTablesetList, EmployeesTablesetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/emp/employedetails') + '/test/flp.html#app-preview',
        pages: {
			onTheEmployeesTablesetList: EmployeesTablesetList,
			onTheEmployeesTablesetObjectPage: EmployeesTablesetObjectPage
        },
        async: true
    });

    return runner;
});

