//
function script2514(int0: number): void {
    var int1 = 1023;
    var int2 = script20385();
    var int3 = enum_getvalue(0, 74, 14569 as cs2enum, int0);
    if ((int3 == -1 as dbrow)) {
        return;
    };
    var int4 = -1;
    var int5 = DB_GETFIELDCOUNT(int3, 127024);
    var int6 = 0;
    if ((int5 > 0)) {
        int1 = int0;
        while ((int6 < int5)) {
            int4 = dbrow_getfield(int3, 127024, int6);
            if ((script18934(int4) == 1)) {
                int6 = int5;
            } else {
                int4 = -1;
            };
            int6 = (int6 + 1);
        };
        if ((int4 == -1)) {
            return;
        };
        var int0 = enum_getreverseindex(74, 0, 14569 as cs2enum, int4, 0);
    } else if ((script2522(int3, int2) == 1)) {
        int1 = int2;
    } else {
        int1 = script2513(int3);
    };
    script20383(int1);
    script20384(int0);
    varplayer_8173 = -1 as struct;
    varplayer_8174 = -1 as struct;
    return;
}