//
function script20861(int0: number, int1: number): [number, number] {
    var int2 = -1;
    var int3 = DB_GETFIELDCOUNT(17540 as dbrow, 1421312);
    var int4 = 0;
    var string0 = "";
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    int2 = (int2 + 1);
    while ((int2 < int3)) {
        [int4, string0] = dbrow_getfield(17540 as dbrow, 1421312, int2);
        if (((int4 != 0) && (int4 != 1))) {
            int5 = CC_SETPARAM_STRING(script20644(int4, 0), 1425408, 0, -1, 0);
            if ((int5 > 0)) {
                int9 = int1;
                var int1 = (int1 + 20);
                int6 = script20635(int1);
                if ((int0 != 1)) {
                    stack(int6);
                    stack(0);
                    int7 = script20642(int0, int8);
                } else {
                    stack(int6);
                    stack(1);
                    int7 = script20642(int0, int8);
                };
                int1 = script20637(int1, int7, int6);
                if ((int7 > 0)) {
                    stack(int4);
                    script20641(script20651(1), int9);
                    int8 = (int8 + int7);
                } else {
                    int1 = int9;
                };
                if ((((int7 >= enum_getvalue(0, 0, 10689, int4)) && (int7 != int5)) && (int0 == 0))) {
                    script2995(98172930, IF_GETNEXTSUBID(comp(1498, 2)), 11, int1, 1, 0, 22, 20, 1, 0, 2099, "End of section. Please use the categories to the left to view more stock.");  // marketplace_store:items_holder
                    int1 = (int1 + 30);
                };
            };
        };
    };
    return [int1, int8];
}