//
function script21602(): void {
    if (((((((((((((STRING_LENGTH(struct_getparam(int0, 2211)) > 0) || (STRING_LENGTH(struct_getparam(int0, 2566)) > 0)) || (struct_getparam(int0, 2567) != -1)) || (struct_getparam(int0, 2562) == 1)) || (struct_getparam(int0, 2564) != -1)) || (struct_getparam(int0, 2565) != 0)) || (struct_getparam(int0, 2568) != -1)) || (struct_getparam(int0, 2570) != -1)) || (struct_getparam(int0, 2571) != -1)) || (struct_getparam(int0, 2572) != -1)) || (struct_getparam(int0, 2573) != -1)) || (STRING_LENGTH(struct_getparam(int0, 2574)) > 0))) {
        stack(1);
        return;
    };
    var int1 = struct_getparam(int0, 2569);
    if ((int1 != -1)) {
        if (((struct_getparam(int1, 2793) > 0) || (struct_getparam(int1, 2799) == 6))) {
            if (((struct_getparam(int1, 2871) <= 0) || (struct_getparam(int1, 2871) == 3))) {
                stack(0);
                return;
            };
        };
        stack(1);
        return;
    };
    var int2 = struct_getparam(int0, 2213);
    if (((int2 != -1) && (struct_getparam(int0, 2561) == 1))) {
        if (((item_getparam(int2, 2655) != -1) || (item_getparam(int2, 2675) != -1))) {
            stack(1);
            return;
        };
    };
    var int3 = struct_getparam(int0, 2568);
    if ((int3 != -1)) {
        switch (DB_GETROWTABLE(int3)) {
            case 5: {
                stack(1);
                return;
            }
            case 86: {
                stack(1);
                return;
            }
            case 88: {
                stack(1);
                return;
            }
            case 94: {
                stack(1);
                return;
            }
            case 235: {
                stack(1);
                return;
            }
            case 370: {
                stack(1);
                return;
            }
        };
    };
    stack(0);
    return;
}