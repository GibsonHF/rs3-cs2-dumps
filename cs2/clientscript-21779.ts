//
function script21779(): void {
    var int0 = 97386510;
    var int1 = cc_getparam(4261);
    stack(1626112);
    stack(int1);
    DB_FIND(0);
    var int2 = dbrow_findnext();
    if ((int2 == -1)) {
        return;
    };
    var int3 = (200 + 50);
    if ((script6431() == 1)) {
        int3 = 300;
    };
    var int4 = DB_GETFIELDCOUNT(int2, 1626144);
    if ((int4 <= 0)) {
        return;
    };
    var string0 = dbrow_getfield(int2, 1626128, 0);
    var int5 = dbrow_getfield(int2, 1626144, 0);
    if ((int5 == -1)) {
        return;
    };
    if ((STRING_LENGTH(string0) == 0)) {
        string0 = struct_getparam(int5, 2210);
    };
    var int6 = script14747(int0, 0, 0, int3, string0, -1, 0);
    int6 = script14748(int0, 0, int6);
    var int7 = 0;
    var int8 = -1;
    var int9 = -1;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var string1 = "";
    var int16 = 0;
    while ((int7 < int4)) {
        int8 = dbrow_getfield(int2, 1626144, int7);
        if ((int8 != -1)) {
            [int9, int6] = script14749(int0, 0, int6, (int7 + 1), 0);
            int10 = int6;
            int11 = struct_getparam(int8, 2212);
            int12 = (4 + 4);
            int14 = ((int12 + 35) + (3 * 4));
            int15 = ((int3 - int14) - 4);
            int6 = script14757(int0, int14, int6, int15, struct_getparam(int8, 2210), 16777215);
            string1 = struct_getparam(int8, 2211);
            if ((STRING_LENGTH(string1) > 0)) {
                int6 = script14758(int0, int14, int6, int15, string1, 16777215);
            };
            int13 = script14761(int0, int12, (int10 + 2), 35, 8, int11, 16777215);
            int16 = MAX((int6 - int10), ((int13 - int10) + 2));
            int6 = script14750(int0, int9, (int10 + int16), 0);
        };
        int7 = (int7 + 1);
    };
    IF_SETSIZE(int3, (int6 - 2), 0, 0, int0);
    return;
}