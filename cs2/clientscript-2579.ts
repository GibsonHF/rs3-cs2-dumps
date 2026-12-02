//
function script2579(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number): number {
    var int6 = item_getparam(int0, 7796);
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    if ((int6 != -1 as dbrow)) {
        int7 = dbrow_getfield(int6, 147472, 0);
        int8 = (int7 + dbrow_getfield(int6, 147488, 0));
        int9 = dbrow_getfield(int6, 147456, 0);
        int10 = item_getparam(int0, 7804);
        if ((int10 > 0)) {
            int7 = (int7 + int10);
            int8 = (int8 + int10);
        };
    };
    var int11 = script14090(1265);
    var int12 = INV_GETOBJ(94 as inv, 3);
    if ((((int12 != -1 as obj) && (int11 != -1 as obj)) && (script7960(int12, 14) > script7960(int11, 14)))) {
        int11 = int12;
    };
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    if (((int11 != -1 as obj) && (item_getparam(int11, 7796) != -1 as dbrow))) {
        int13 = dbrow_getfield(item_getparam(int11, 7796), 147472, 0);
        int14 = (int13 + dbrow_getfield(item_getparam(int11, 7796), 147488, 0));
        int15 = dbrow_getfield(item_getparam(int11, 7796), 147456, 0);
        int16 = item_getparam(int11, 7804);
        if ((int16 > 0)) {
            int13 = (int13 + int16);
            int14 = (int14 + int16);
        };
    };
    var string0 = "";
    var string1 = "";
    if ((int6 != -1 as dbrow)) {
        string1 = "Mining damage: ";
        if ((int11 == -1 as obj)) {
            string0 = "<col=00ff00>";
        } else if ((int7 > int13)) {
            string0 = "<col=00ff00>";
        } else if ((int7 < int13)) {
            string0 = "<col=ff0000>";
        } else {
            string0 = GET_COL_TAG(int1);
        };
        string1 = strconcat(string1, `${string0}${inttostring(int7, 10)}</col> - `);
        if ((int11 == -1 as obj)) {
            string0 = "<col=00ff00>";
        } else if ((int8 > int14)) {
            string0 = "<col=00ff00>";
        } else if ((int8 < int14)) {
            string0 = "<col=ff0000>";
        } else {
            string0 = GET_COL_TAG(int1);
        };
        string1 = strconcat(string1, `${string0}${inttostring(int8, 10)}</col>`);
        var int5 = script7235(string1, "", int2, int3, int4, int5);
        if ((int11 == -1 as obj)) {
            string0 = "<col=00ff00>";
        } else if ((int9 > int15)) {
            string0 = "<col=00ff00>";
        } else if ((int9 < int15)) {
            string0 = "<col=ff0000>";
        } else {
            string0 = GET_COL_TAG(int1);
        };
        int5 = script7235(`Rock penetration: ${string0}${inttostring(int9, 10)}</col>`, "", int2, int3, int4, int5);
    };
    return int5;
}