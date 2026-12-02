//
function script3828(): void {
    if ((int0 == -1)) {
        stack("This path is unavailable.");
        return;
    };
    stack(1613952);
    stack(int0);
    DB_FIND(0);
    var int1 = 0;
    var int2 = dbrow_findnext();
    while ((int2 != -1)) {
        int1 = (int1 + 1);
        int2 = dbrow_findnext();
    };
    var int3 = 0;
    var int4 = -1;
    var int5 = -1;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = -1;
    var int12 = 0;
    while ((int3 < int1)) {
        stack(1613952);
        stack(int0);
        DB_FIND(0);
        int2 = DB_FIND_GET(int3);
        stack(1605784);
        stack(int2);
        DB_FIND(0);
        int6 = 0;
        int4 = dbrow_findnext();
        while ((int4 != -1)) {
            int6 = (int6 + 1);
            int4 = dbrow_findnext();
        };
        int7 = 0;
        while ((int7 < int6)) {
            stack(1605784);
            stack(int2);
            DB_FIND(0);
            int4 = DB_FIND_GET(int7);
            int5 = script473(dbrow_getfield(int4, 1605632, 0));
            int8 = script7231(dbrow_getfield(int4, 1605632, 0), int4);
            int9 = DB_GETFIELDCOUNT(int4, 1605776);
            int11 = script17431(int4, 2);
            int10 = 0;
            while ((int10 < int9)) {
                if ((dbrow_getfield(int4, 1605784, int10) == int2)) {
                    int12 = 1;
                    stack(int5);
                    stack(int4);
                    stack(int8);
                    stack(int11);
                    script10091(int10);
                    if (BRANCH_EQUALS(2)) {
                        stack("");
                        return;
                    };
                };
                int10 = (int10 + 1);
            };
            int7 = (int7 + 1);
        };
        int3 = (int3 + 1);
    };
    if ((int12 == 1)) {
        stack("Complete earlier steps in your Journey to unlock this path.");
        return;
    };
    var int13 = DB_GETFIELDCOUNT(int0, 1609888);
    var int14 = 0;
    var int15 = -1;
    var string0 = dbrow_getfield(int0, 1609904, 0);
    var string1 = "";
    while ((int14 < int13)) {
        int15 = dbrow_getfield(int0, 1609888, int14);
        if ((int15 != -1)) {
            stack(int15);
            script19644();
            if (BRANCH_EQUALS(0)) {
                if ((STRING_LENGTH(string0) > 0)) {
                    stack(string0);
                    return;
                };
                script10092(int15);
                string1 = [];
                stack(`Complete '${string1}' to unlock this path.`);
                return;
            };
        };
        int14 = (int14 + 1);
    };
    stack("");
    return;
}