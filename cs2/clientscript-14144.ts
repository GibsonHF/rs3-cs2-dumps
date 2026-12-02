//
function script14144(int0: number, int1: number): void {
    switch (int0) {
        case 1001: {
            IF_TRIGGEROP(struct_getparam(21301, 3507), 1, 1);
            break;
        }
        case 1056: {
            IF_TRIGGEROP(struct_getparam(53986, 3507), 1, 1);
            break;
        }
        case 1007:
        case -1000:
        case 1017: {
            script675();
            break;
        }
        case 1040: {
            script6358();
            break;
        }
        case -1: {
            return;
        }
        default: {
            script8323(int0, 0);
            break;
        }
    };
    IGNORE_GETNAME_UNFILTERED();
    return;
}