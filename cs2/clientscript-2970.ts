//
function script2970(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number): number {
    if ((int3 == -1 as dbrow)) {
        return int5;
    };
    if ((((int0 == -1) || (int1 == -1)) || (int2 == -1))) {
        return int5;
    };
    var int7 = DB_GETFIELDCOUNT(int3, 127008);
    if ((int7 == 0)) {
        return int5;
    };
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = -1;
    while ((int9 < int7)) {
        int13 = dbrow_getfield(int3, 127008, int9);
        int10 = struct_getparam(int13, 2555);
        if ((((int3 != 1307 as dbrow) || (int10 <= 5)) || (varclient_8580 == 1))) {
            int12 = script9395(int13);
            if ((script16146(int13, int12) == 1)) {
                var int5 = script18933(int0, int1, int2, int13, int4, int9, int8, int5, int6, int12);
                int8 = (int8 + 1);
            };
        };
        if (((int3 == 1307 as dbrow) && (int10 == 5))) {
            stack(int5);
            stack(int6);
            script21538();
            int5 = [];
        };
        int9 = (int9 + 1);
    };
    return int5;
}