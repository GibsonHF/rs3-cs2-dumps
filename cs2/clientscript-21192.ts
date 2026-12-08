//
function script21192(): void {
    switch (int0) {
        case 3064: {
            if ((DATE_RUNEDAY() < 9050)) {
                stack("Coming Soon");
                return;
            };
            break;
        }
        case 52711: {
            if ((script20848() == 1)) {
                stack(`<sprite=36705> ${struct_getparam(int0, 3455)}`);
                return;
            };
            break;
        }
    };
    stack(struct_getparam(int0, 3455));
    return;
}