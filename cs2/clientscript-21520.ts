//
function script21520(): void {
    if ((int2 == -1)) {
        var int2 = (ENUM_GETOUTPUTCOUNT(int1) - 1);
    };
    var int5 = struct_getparam(int0, 2555);
    var int6 = 0;
    var string0 = "";
    while ((int6 <= int2)) {
        string0 = enum_getvalue(0, 36, int1, int6);
        if (((int6 == 0) && (int5 > 0))) {
            string0 = `Action Bar Preset ${inttostring(int5, 10)}`;
        };
        CC_LIST_ADDENTRY(int6, string0, -1);
        if ((int6 == int4)) {
            CC_LIST_SETISSELECTED(int6, 1, 0);
        };
        int6 = (int6 + 1);
    };
    CC_SETENABLED(script12585(int3));
    return;
}