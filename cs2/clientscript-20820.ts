//
function script20820(int0: number): number {
    if ((dbrow_getfield(int0, 1515680, 0) != 0)) {
        switch (dbrow_getfield(int0, 1515616, 0)) {
            case 8:
            case 10:
            case 24:
            case 11:
            case 6: {
                break;
            }
            default: {
                return 1;
            }
        };
        return 0;
    };
    return 0;
}