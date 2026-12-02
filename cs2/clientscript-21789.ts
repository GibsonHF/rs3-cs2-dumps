//
function script21789(): void {
    var int1 = 8;
    var string0 = "";
    var string1 = "<br><sprite=21341> ";
    var string2 = "<sprite=21341> ";
    var int2 = DB_GETFIELDCOUNT(int0, 360688);
    var int3 = DB_GETFIELDCOUNT(int0, 360720);
    var int4 = -1;
    var int5 = -1;
    var int6 = 0;
    var int7 = -1;
    if ((dbrow_getfield(int0, 360464, 0) != 2)) {
        stack("Materials");
        stack(int1);
        script21579();
        int1 = [];
        int7 = (int7 + 1);
        while ((int7 < int2)) {
            [int4, int6] = dbrow_getfield(int0, 360688, int7);
            if ((int7 > 0)) {
                string0 = strconcat(string0, "<br>");
            };
            if ((int4 != -1)) {
                string0 = strconcat(string0, `${string2}${OC_NAME(int4)}`);
            };
        };
        stack(string0);
        stack(int1);
        script21580();
        int1 = [];
        int7 = -1;
        string0 = "";
        stack("Artefacts");
        stack(int1);
        script21579();
        int1 = [];
        int7 = (int7 + 1);
        while ((int7 < int3)) {
            [int5, int6] = dbrow_getfield(int0, 360720, int7);
            if ((int7 > 0)) {
                string0 = strconcat(string0, "<br>");
            };
            if ((int5 != -1)) {
                switch (DB_GETROWTABLE(int5)) {
                    case 89: {
                        int4 = dbrow_getfield(int5, 364640, 0);
                        break;
                    }
                    default: {
                        int4 = -1;
                        break;
                    }
                };
                if ((int4 != -1)) {
                    string0 = strconcat(string0, `${string2}${OC_NAME(int4)}`);
                };
            };
        };
        stack(string0);
        stack(int1);
        script21580();
        int1 = [];
        int7 = -1;
        string0 = "";
    };
    stack("Locations");
    stack(int1);
    script21579();
    int1 = [];
    var int8 = db_find_with_count(352528, int0, 0);
    var int9 = -1;
    int7 = (int7 + 1);
    while ((int7 < int8)) {
        int9 = dbrow_findnext();
        if ((int7 > 0)) {
            string0 = strconcat(string0, "<br>");
        };
        if ((int9 != -1)) {
            string0 = strconcat(string0, `${string2}${dbrow_getfield(int9, 352288, 0)}`);
        };
    };
    stack(string0);
    stack(int1);
    script21580();
    int1 = [];
    stack(int1);
    return;
}