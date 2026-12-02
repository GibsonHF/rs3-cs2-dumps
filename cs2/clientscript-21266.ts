//
function script21266(): void {
    var string0 = inttostring(int0, 10);
    if ((int1 == 1)) {
        string0 = TOSTRING_LOCALISED(int0, 1);
    };
    if ((MAP_LANG() == 3)) {
        if ((int0 == 1)) {
            stack(`${string0}º`);
            return;
        };
        stack(string0);
        return;
    };
    if (((int0 >= 11) && (int0 <= 13))) {
        stack(`${string0}th`);
        return;
    };
    switch (MODULO(int0, 10)) {
        case 1: {
            stack(`${string0}st`);
            return;
        }
        case 2: {
            stack(`${string0}nd`);
            return;
        }
        case 3: {
            stack(`${string0}rd`);
            return;
        }
    };
    stack(`${string0}th`);
    return;
}