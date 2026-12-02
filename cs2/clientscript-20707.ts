//
function script20707(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number): number {
    var int8 = 0;
    if ((int7 == 1)) {
        var int4 = (int4 / 2);
        if ((MODULO(int3, 2) == 1)) {
            int8 = int4;
        };
    };
    var int9 = -1;
    [int9, int2] = script14749(int0, 0, int2, int3, int7);
    var int10 = int2;
    var int11 = ((((int8 + 4) + 4) + (35 + 2)) + (2 * 4));
    var int12 = ((((int4 - (2 * 4)) - 4) - (35 + 2)) - (2 * 4));
    var int13 = 16777215;
    if ((int6 > 1)) {
        int2 = script14757(int0, int11, int2, int12, struct_getparam(int5, 2210), int13);
    };
    var int14 = struct_getparam(int5, 2213);
    if ((struct_getparam(int5, 9417) != -1 as obj)) {
        int14 = struct_getparam(int5, 9417);
    };
    var string0 = "";
    if ((int14 == -1 as obj)) {
        int2 = script14758(int0, int11, int2, int12, "XP training method<br><br>No resource", int13);
    } else {
        string0 = OC_NAME(int14);
        if (((STRING_LENGTH(string0) == 0) && (int6 == 1))) {
            string0 = dbrow_getfield(int1, 1466384, 0);
        };
        if (((STRING_LENGTH(string0) == 0) && (int6 == 1))) {
            string0 = struct_getparam(int5, 2210);
        };
        int2 = script14759(int0, int11, int2, int12, int14, string0, int13);
    };
    var int15 = (int2 - int10);
    int11 = ((int8 + 4) + 4);
    var int16 = (((35 + 2) + 2) + enum_getvalue(25, 0, 8549, 26));
    int15 = MAX(int15, int16);
    int2 = (int10 + ((((int15 - (35 + 2)) - enum_getvalue(25, 0, 8549, 26)) - (2 * 2)) / 2));
    script14761(int0, int11, int2, 35, 23, struct_getparam(int5, 2212), int13);
    int2 = script14750(int0, int9, (int10 + int15), int7);
    stack(int2);
    return int9;
}