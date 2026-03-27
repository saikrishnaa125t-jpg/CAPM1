using projectservise as service from '../../srv/schema';
annotate service.EmployeesTableset with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : EmployeeID,
            },
            {
                $Type : 'UI.DataField',
                Value : name,
            },
            {
                $Type : 'UI.DataField',
                Value : email,
            },
            {
                $Type : 'UI.DataField',
                Value : manager,
            },
            {
                $Type : 'UI.DataField',
                Value : Department_code,
            },
            {
                $Type : 'UI.DataField',
                Value : salary,
                Label : 'salary',
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Emlploye information',
            ID : 'Emlployeinformation',
            Target : 'TravelRequests/@UI.LineItem#Emlployeinformation',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : EmployeeID,
        },
        {
            $Type : 'UI.DataField',
            Value : name,
        },
        {
            $Type : 'UI.DataField',
            Value : email,
        },
        {
            $Type : 'UI.DataField',
            Value : TravelRequests.startDate,
        },
        {
            $Type : 'UI.DataField',
            Value : TravelRequests.travelFrom,
        },
        {
            $Type : 'UI.DataField',
            Value : TravelRequests.travelTo,
        },
        {
            $Type : 'UI.DataField',
            Value : manager,
        },
        {
            $Type : 'UI.DataField',
            Value : Department_code,
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'projectservise.promoteemploye',
            Label : 'promoteemploye',
        },
        {
            $Type : 'UI.DataField',
            Value : salary,
            Label : 'salary',
        },
    ],
    UI.HeaderInfo : {
        TypeName : 'PROject',
        TypeNamePlural : 'Number of EMployes',
        Title : {
            $Type : 'UI.DataField',
            Value : name,
        },
       
    },
    UI.Identification : [
        
    ],
    UI.SelectionFields : [
        Department_code,
    ],
);

annotate service.TravelRequestset with @(
    UI.LineItem #Emlployeinformation : [
        {
            $Type : 'UI.DataField',
            Value : EmployeesTable.salary,
            Label : 'salary',
        },
        {
            $Type : 'UI.DataField',
            Value : EmployeesTable.name,
        },
        {
            $Type : 'UI.DataField',
            Value : EmployeesTable.manager,
        },
        {
            $Type : 'UI.DataField',
            Value : EmployeesTable.email,
        },
        {
            $Type : 'UI.DataField',
            Value : EmployeesTable.EmployeeID,
        },
        {
            $Type : 'UI.DataField',
            Value : EmployeesTable.Department_code,
        },
    ]
);

annotate service.EmployeesTableset with {
    Department @(
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'Departmentset',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterInOut',
                    LocalDataProperty : Department_code,
                    ValueListProperty : 'code',
                },
            ],
            Label : 'Value help for Department',
        },
        Common.ValueListWithFixedValues : false,
)};

annotate service.Departmentset with {
    code @Common.Text : Name
};

