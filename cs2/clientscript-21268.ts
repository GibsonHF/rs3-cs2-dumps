//
function script21268(): void {
    if ((int0 == -1 as obj)) {
        stack(0);
        return;
    };
    if (((OC_CATEGORY(OC_UNCERT(int0)) == 57 as category) || (enum_hasoutput(33, 16065 as cs2enum, OC_UNCERT(int0)) == 1))) {
        stack(1);
        return;
    };
    switch (OC_UNCERT(int0)) {
        case 5001:
        case 3379:
        case 11328:
        case 11332:
        case 11330:
        case 37762:
        case 37764:
        case 37768:
        case 64837:
        case 64838:
        case 64839:
        case 56165: {
            stack(1);
            return;
        }
    };
    stack(0);
    return;
}