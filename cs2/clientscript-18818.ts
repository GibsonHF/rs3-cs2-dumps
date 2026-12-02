//
function script18818(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    [int2, int3, int4, int5] = script17429(int0);
    var int6 = 0;
    var int7 = 0;
    switch (int1) {
        case 0: {
            int6 = int4;
            int7 = int5;
            break;
        }
        case 1: {
            int6 = int2;
            int7 = int3;
            break;
        }
        case 2: {
            int6 = (int4 + int2);
            int7 = (int5 + int3);
            break;
        }
        default: {
            script12478(`Unexpected mode: ${inttostring(int1, 10)} - returning as combined.`);
            int6 = (int4 + int2);
            int7 = (int5 + int3);
            break;
        }
    };
    if ((int7 <= 0)) {
        stack(0);
        stack(0);
        stack(0);
        return;
    };
    stack(int6);
    stack(int7);
    stack(SCALE(int6, int7, 100));
    return;
}