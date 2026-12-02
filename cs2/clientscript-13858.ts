//
function script13858(int0: number, int1: number, int2: number, int3: number, int4: number): number {
    if (((varplayer_12314 > 0) && (int0 == 37398))) {
        return script20122(int2, int4);
    };
    var int5 = -1;
    var int6 = -1 as graphic;
    var int7 = 0;
    var string0 = "";
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    if ((int0 == 21186)) {
        int5 = script3609();
    };
    if (((int5 != -1) && (script246(int5) == 1))) {
        if ((script3612(int5) == 1)) {
            int6 = dbrow_getfield(int5, 299280, 0);
        };
        if ((int6 == -1 as graphic)) {
            int6 = dbrow_getfield(int5, 299264, 0);
        };
        if ((int6 != -1 as graphic)) {
            return int6;
        };
    };
    var int11 = -1 as graphic;
    if (((int4 == 0) && (script6431() == 1))) {
        if ((int3 == 4)) {
            int11 = struct_getparam(int0, 8097);
        } else {
            int11 = struct_getparam(int0, 8096);
        };
        if ((int11 != -1 as graphic)) {
            return int11;
        };
    };
    if ((int0 == 21287)) {
        var int2 = 1;
    };
    if (((int2 == 1) && (varbitplayer_27169 == 1))) {
        int11 = struct_getparam(int0, 4394);
        if ((int11 != -1 as graphic)) {
            return int11;
        };
    };
    return struct_getparam(int0, 3496);
}