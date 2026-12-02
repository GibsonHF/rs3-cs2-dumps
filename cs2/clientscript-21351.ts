//
function script21351(): void {
    var int2 = DB_GETFIELDCOUNT(int0, 1601568);
    var int3 = int2;
    var int4 = -1;
    var string0 = "";
    var int5 = 0;
    var int6 = 0;
    var int7 = comp(870, 8);  // trh56_dragon_pendant_metalic_abilities:ability2
    if ((IF_GETWIDTH(int7) < 220)) {
        int6 = 1;
    };
    int3 = (int3 - 1);
    while ((int3 >= 0)) {
        int4 = dbrow_getfield(int0, 1601568, int3);
        script3821(int4);
        if (BRANCH_EQUALS(1)) {
            stack(int4);
            stack(int3);
            stack(0);
            stack("???");
            stack(9342606);
            stack(9342606);
            stack(int6);
            stack(1);
            stack(int1);
            script21352();
        } else {
            string0 = dbrow_getfield(int4, 1605648, 0);
            if ((varclient_8561 == int3)) {
                stack(int4);
                stack(int3);
                stack(1);
                stack(string0);
                stack(16235117);
                stack(16777215);
                stack(int6);
                stack(0);
                stack(int1);
                script21352();
            } else {
                stack(int4);
                stack(int3);
                stack(1);
                stack(string0);
                stack(14931919);
                stack(14931919);
                stack(int6);
                stack(1);
                stack(int1);
                script21352();
            };
        };
    };
    if ((IF_FIND(comp(870, 8)) == 1)) {  // trh56_dragon_pendant_metalic_abilities:ability2
        stack(57016329);
        stack(57016328);
        stack(cc_getparam(8060));
        stack(-1);
        stack(varclient_8561);
        stack(0);
        script21458();
        stack(1);
        script21530();
    };
    return;
}