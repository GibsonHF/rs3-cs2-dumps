//
function script9407(int0: number, int1: number, int2: number): string {
    var int3 = -1;
    var string0 = "";
    switch (int0) {
        case 2: {
            return ACHIEVEMENT_GETNAME(int2);
        }
        case 1: {
            return script2103(enum_getvalue(0, 3, 2252, int1));
        }
        case 3: {
            stack(0);
            stack(73);
            stack(12251);
            stack(int1);
            script21285();
            int3 = enum_getvalue();
            if ((int3 != -1)) {
                string0 = strconcat(script13284(int3), " ");
                return string0;
            };
            break;
        }
        case 4: {
            int3 = script16319(int1);
            if ((int3 != -1)) {
                return script17039(int3);
            };
            return `No Challenge in Slot ${inttostring(int1, 10)}`;
        }
        case 5: {
            return enum_getvalue(0, 36, 108, int1);
        }
        case 6: {
            int3 = enum_getvalue(0, 73, 6452, int1);
            if ((int3 != -1)) {
                return struct_getparam(int3, 1266);
            };
            return "";
        }
        case 7: {
            return script16090();
        }
        case 8: {
            return script14060();
        }
        case 9: {
            if ((int1 == 0)) {
                return `Task A: ${dbrow_getfield(varplayer_9064, 303104, 0)}`;
            };
            return `Task B: ${dbrow_getfield(varplayer_9071, 303104, 0)}`;
        }
        case 10: {
            return dbrow_getfield(script17905(int1), 1019904, 0);
        }
        case 11: {
            stack(int1);
            script21667();
            return;
        }
        case 12: {
            stack(int1);
            script21668();
            return;
        }
        case 13: {
            stack(int1);
            script21671();
            return;
        }
        default: {
            return "";
        }
    };
    return "";
}