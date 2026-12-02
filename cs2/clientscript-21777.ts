//
function script21777(): void {
    var int4 = -1 as quest;
    var int5 = -1;
    if ((int2 < 60)) {
        if ((int3 <= 1)) {
            stack("");
            return;
        };
        stack(`Level ${inttostring(int3, 10)} ${enum_getvalue(0, 36, 108 as cs2enum, int2)}`);
        return;
    };
    if ((int2 == 61)) {
        int4 = enum_getvalue(0, 3, 2252 as cs2enum, int3);
        if ((int4 != -1 as quest)) {
            stack(`Complete '${script2103(int4)}'`);
            return;
        };
    };
    if ((int2 == 60)) {
        int5 = script5795(int3);
        if ((int5 != -1)) {
            stack(`Complete '${struct_getparam(int5, 1266)}'`);
            return;
        };
    };
    if ((int2 == 62)) {
        if (((struct_getparam(int0, 1268) == 3047) && (int1 == 1))) {
            stack("");
            return;
        };
        if (((struct_getparam(int0, 1268) == 881) && (int1 == 2))) {
            stack("");
            return;
        };
        stack(REMOVETAGS(script3223(struct_getparam(int0, 1268), int1)));
        return;
    };
    stack("");
    return;
}