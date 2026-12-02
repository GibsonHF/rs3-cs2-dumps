//
function script21361(): void {
    script3811();
    var int0 = [];
    var int1 = dbrow_getfield(int0, 1601568, varbitclient_14888);
    var int2 = DB_GETFIELDCOUNT(int1, 1605776);
    var int3 = 0;
    var int4 = -1;
    var int5 = -1;
    while ((int3 < int2)) {
        int4 = dbrow_getfield(int1, 1605784, int3);
        stack(int4);
        script19645();
        int5 = [];
        if (((int5 != -1) && (CC_FINDBYCATEGORY(comp(870, 37), int3, 11) == 1))) {
            stack(57016357);
            stack(int3);
            stack(int4);
            stack(int5);
            stack(varbitclient_14908);
            stack(0);
            script21360();
        };
        int3 = (int3 + 1);
    };
    return;
}