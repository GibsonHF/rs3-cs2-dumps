//
function script21435(): void {
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 2;
    var int11 = MAX(1, ((int2 + int10) / (36 + int10)));
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = -1 as obj;
    if ((int5 != -1 as cs2enum)) {
        int7 = ENUM_GETOUTPUTCOUNT(int5);
    } else if ((int6 != -1 as dbrow)) {
        int7 = DB_GETFIELDCOUNT(int6, 1614128);
    };
    while ((int9 < int7)) {
        if ((int5 != -1 as cs2enum)) {
            int19 = enum_getvalue(0, 33, int5, int9);
        } else {
            int19 = dbrow_getfield(int6, 1614128, int9);
        };
        if ((int19 != -1 as obj)) {
            int8 = (int8 + 1);
        };
        int9 = (int9 + 1);
    };
    if ((int8 == 0)) {
        stack(int1);
        stack(0);
        return;
    };
    int15 = (((int8 + int11) - 1) / int11);
    int18 = (((int4 + ((int15 - 1) * (36 + 4))) + 36) + 2);
    stack(0);
    stack(int1);
    var int1 = (int1 + 1);
    script15937(0, 0, 0, 0, 0, int18, 1, 0);
    int9 = 0;
    while ((int9 < int7)) {
        if ((int5 != -1 as cs2enum)) {
            int19 = enum_getvalue(0, 33, int5, int9);
        } else {
            int19 = dbrow_getfield(int6, 1614128, int9);
        };
        if ((int19 != -1 as obj)) {
            int13 = MODULO(int12, int11);
            int14 = (int12 / int11);
            int16 = (int13 * (36 + int10));
            int17 = ((int3 + int4) + (int14 * (36 + 4)));
            script10764(int0, 21363, int16, int17, 36, (36 + 2), -1);
            CC_CREATE(int0, 5, IF_GETNEXTSUBID(int0));
            CC_SETSIZE(36, 32, 0, 0);
            CC_SETPOSITION(((int16 + ((36 - 36) / 2)) + 1), (int17 + ((36 - 32) / 2)), 0, 0);
            CC_SETOBJECT_NONUM(int19, 1);
            CC_SETONMOUSEREPEAT(callback(script9564, int19, -2147483645, CC_GETID()));
            int12 = (int12 + 1);
        };
        int9 = (int9 + 1);
    };
    int1 = MAX(int1, IF_GETNEXTSUBID(int0));
    stack(int1);
    stack(int18);
    return;
}