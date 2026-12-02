//
function script21782(): void {
    var int4 = 0;
    var int5 = -1;
    var int6 = 0;
    var int7 = -1;
    var int8 = 0;
    var int9 = 0;
    var int10 = -1;
    if ((int3 == 1)) {
        int4 = -1;
    };
    var int11 = DB_GETFIELDCOUNT(int1, 1466400);
    if ((int11 <= 0)) {
        stack(0);
        return;
    };
    var int12 = dbrow_getfield(int1, 1466400, MAX((int11 - 1), 0));
    if ((int12 == -1)) {
        stack(0);
        return;
    };
    var int13 = 0;
    var string0 = "";
    var int14 = 0;
    [int13, string0, int14] = script16461(int12, script42(struct_getparam(int12, 2217)));
    var string1 = dbrow_getfield(int1, 1466384, 0);
    if ((STRING_LENGTH(string1) == 0)) {
        string1 = struct_getparam(int12, 2210);
    };
    int6 = script14747(int0, 0, int6, int2, string1, int14, 0);
    int6 = script14748(int0, 0, int6);
    if ((STRING_LENGTH(string0) > 0)) {
        int6 = script16462(int0, 0, int6, int2, int13, string0);
        int6 = script14748(int0, 0, int6);
    };
    int7 = (int7 + 1);
    while ((int7 < int11)) {
        int12 = dbrow_getfield(int1, 1466400, int7);
        if ((int12 != -1)) {
            int4 = (int4 + 1);
            if ((int3 == 1)) {
                if ((MODULO(int4, 2) == 0)) {
                    int8 = int6;
                } else {
                    int6 = int8;
                };
            };
            [int6, int5] = [int0, script20707(int1, int6, int4, int2, int12, int11, int3)];
            if ((int3 == 1)) {
                if ((MODULO(int4, 2) == 0)) {
                    int9 = int6;
                    int10 = int5;
                } else {
                    int6 = MAX(int6, int9);
                    script14750(int0, int10, (int6 - 8), 1);
                    script14750(int0, int5, (int6 - 8), 1);
                };
            };
        };
    };
    stack((int6 - 2));
    return;
}