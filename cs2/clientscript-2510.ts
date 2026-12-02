//
function script2510(int0: number, int1: number): [number, number] {
    var int2 = enum_getvalue(0, 74, 14569 as cs2enum, int0);
    var int3 = enum_getvalue(0, 74, 14569 as cs2enum, int1);
    if ((int3 == -1 as dbrow)) {
        return script2511();
    };
    script20387();
    if ((DB_GETFIELDCOUNT(int3, 127024) == 0)) {
        if ((script18934(int3) == 0)) {
            return script2511();
        };
        return [script2512(int2, int3, int0), int1];
    };
    var int4 = 0;
    var int5 = DB_GETFIELDCOUNT(int3, 127024);
    var int6 = -1;
    while ((int4 < int5)) {
        int6 = dbrow_getfield(int3, 127024, int4);
        if ((script18934(int6) == 1)) {
            return [int1, enum_getreverseindex(74, 0, 14569 as cs2enum, int6, 0)];
        };
        int4 = (int4 + 1);
    };
    return script2511();
}