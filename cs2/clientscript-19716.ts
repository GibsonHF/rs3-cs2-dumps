//
function script19716(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    var int6 = 97976340;
    var int7 = 97976339;
    var int8 = 97976333;
    var int9 = 97976338;
    var int10 = -1 as npc;
    var int11 = -1 as struct;
    switch (int0) {
        case 4: {
            script18695(int2, int6, int7, int9, int8, int6, 50, int3, int4);
            break;
        }
        case 2: {
            break;
        }
        case 5: {
            if ((int1 == 1)) {
                int11 = enum_getvalue(73, 73, 7225 as cs2enum, int2);
                switch (int4) {
                    case 0: {
                        int10 = struct_getparam(int11, 3148);
                        break;
                    }
                    case 1: {
                        int10 = struct_getparam(int11, 3150);
                        break;
                    }
                    case 2: {
                        int10 = struct_getparam(int11, 3152);
                        break;
                    }
                };
                stack(int10);
                stack(script17961(int10, int2));
                stack(script4442());
                script19031(varclient_4888, 97976336);
            } else {
                unk11016(`Variant button selected for an unsupported pet subcategory ${inttostring(int1, 10)}.`);
                return;
            };
            break;
        }
        default: {
            unk11016(`Variant button selected for an unsupported category ${inttostring(int0, 10)}.`);
            return;
        }
    };
    script20076(int5, int4);
    return;
}