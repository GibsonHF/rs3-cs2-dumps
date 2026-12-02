//
function script21302(): void {
    if ((int1 == -1)) {
        stack(int0);
        script21296();
        var int1 = [];
    };
    if ((int1 == 0)) {
        stack(0);
        return;
    };
    if ((enum_hasoutput(0, 98 as cs2enum, int1) == 1)) {
        stack(enum_getvalue(0, 0, 98, int1));
        return;
    };
    if ((enum_hasoutput(0, 92 as cs2enum, int1) == 1)) {
        stack(enum_getvalue(0, 0, 92, int1));
        return;
    };
    if ((enum_hasoutput(0, 85 as cs2enum, int1) == 1)) {
        stack(enum_getvalue(0, 0, 85, int1));
        return;
    };
    switch (int1) {
        case 31: {
            stack(3740);
            return;
        }
        case 53: {
            stack(22500);
            return;
        }
        case 77: {
            stack(27000);
            return;
        }
        case 101: {
            stack(58887);
            return;
        }
        case 125: {
            stack(194011);
            return;
        }
        case 34: {
            stack(120960);
            return;
        }
        case 44: {
            switch (int0) {
                case 5317:
                case 5375: {
                    stack(193018);
                    return;
                }
                case 31437:
                case 32294: {
                    stack(231621);
                    return;
                }
            };
            break;
        }
    };
    stack(0);
    return;
}