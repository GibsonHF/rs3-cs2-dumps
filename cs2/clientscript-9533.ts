//
function script9533(int0: number, int1: number, int2: number, int3: number): string {
    var int4 = -1;
    var int5 = -1;
    var string0 = "";
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = -1;
    var int11 = 0;
    var int12 = -1;
    var string1 = "";
    switch (int0) {
        case 2: {
            stack(script15321(int3));
            return "";
        }
        case 3: {
            stack(0);
            stack(73);
            stack(12251);
            stack(int1);
            script21285();
            int4 = enum_getvalue();
            if ((int4 != -1)) {
                stack(script13285(int4, 1));
                return "";
            };
            break;
        }
        case 1: {
            int5 = enum_getvalue(0, 3, 2252, int1);
            if ((int5 != -1)) {
                stack(script8220(int5));
                return "";
            };
            stack("");
            return "";
        }
        case 4: {
            int4 = script16319(int1);
            if ((int4 != -1)) {
                if (((script16442(int1) >= struct_getparam(int4, 2235)) && (script18262(script16500(int1)) == 1))) {
                    stack("Claim your reward in the Challenges tab of Adventures");
                    return "";
                };
                stack(script17230(int4, script16500(int1)));
                return "";
            };
            stack(script17177(script17176()));
            return "";
        }
        case 5: {
            [int7, int8, int9] = script4037(int1);
            int10 = enum_getvalue(0, 17, 681, int1);
            if ((int10 == -1)) {
                stack("");
                return "";
            };
            if ((int7 == 1)) {
                int8 = enum_getvalue(0, 0, script12289(int10), int8);
            };
            int11 = MAX(0, (int8 - STAT_VISIBLE_XP_ACTUAL(int10)));
            stack(`${TOSTRING_LOCALISED(int11, 1)} XP Remaining`);
            return "";
        }
        case 6: {
            int4 = enum_getvalue(0, 73, 6452, int1);
            if ((int4 != -1)) {
                stack(struct_getparam(int4, 1273));
                return "";
            };
            stack("");
            return "";
        }
        case 7: {
            stack(script7682(0));
            return "";
        }
        case 8: {
            stack(script7683(0));
            return "";
        }
        case 9: {
            if ((int2 == 1)) {
                stack(`${script3188(int1)}<br><br>${inttostring(script3603(int1), 10)}/${inttostring(script3605(int1), 10)}`);
                return "";
            };
            stack(`${inttostring(script3603(int1), 10)}/${inttostring(script3605(int1), 10)}`);
            return "";
        }
        case 10: {
            int12 = script17905(int1);
            string0 = dbrow_getfield(dbrow_getfield(int12, 1019937, 0), 1024016, 0);
            string1 = script18073(int12);
            if ((STRING_LENGTH(string1) > 0)) {
                string0 = strconcat(string0, `<br>${string1}`);
            };
            string0 = strconcat(string0, `<br><br>${inttostring(script17903(int1), 10)}/${inttostring(dbrow_getfield(int12, 1019984, 0), 10)}`);
            stack(string0);
            return "";
        }
        case 11: {
            stack("");
            return "";
        }
        case 12: {
            stack("");
            return "";
        }
        case 13: {
            stack(int1);
            script21676();
            return;
        }
        default: {
            stack("");
            return "";
        }
    };
    stack("");
    return "";
}