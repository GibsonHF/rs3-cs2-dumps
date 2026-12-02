//
function script21368(): void {
    var int9 = 0;
    var int10 = -1;
    var int11 = -1;
    var int12 = 0;
    var int13 = 12;
    if (((int2 != -1) && (int3 != 0))) {
        stack(int2);
        script6769();
        if (BRANCH_EQUALS(1)) {
            if ((int2 == 7848)) {
                stack(int1);
                int9 = script18986();
            } else if ((int2 == 7847)) {
                if ((WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int0, 1605664, 0)) == 1)) {
                    int9 = 1;
                } else if ((script17431(int0, 0) >= 100)) {
                    int9 = 1;
                };
            } else {
                stack(int2);
                script19644();
                int9 = [];
            };
        };
    };
    stack(int6);
    stack(int3);
    stack(int9);
    script21329();
    [int10, int11, int12, int13] = [];
    if ((int10 != -1)) {
        script7918(int8, 2, 0, 0, 0, 1, (8192 + 1), int13, 2, 0, int10);
        stack(-1);
        stack(int12);
        script21369();
    };
    stack(int7);
    stack(int3);
    stack(int9);
    script21329();
    [int10, int11, int12, int13] = [];
    if ((int10 != -1)) {
        script7918(int8, 3, 0, 0, 2, 1, (8192 + 1), int13, 2, 0, int10);
        stack(-1);
        stack(int12);
        script21369();
    };
    stack(int4);
    stack(int3);
    stack(int9);
    script21329();
    [int10, int11, int12, int13] = [];
    if ((int11 != -1)) {
        script7918(int8, 4, 0, 0, 1, 0, int13, (8192 + 1), 0, 2, int11);
        stack(-1);
        stack(int12);
        script21369();
    };
    stack(int5);
    stack(int3);
    stack(int9);
    script21329();
    [int10, int11, int12, int13] = [];
    if ((int11 != -1)) {
        script7918(int8, 5, 0, 0, 1, 2, int13, (8192 + 1), 0, 2, int11);
        stack(-1);
        stack(int12);
        script21369();
    };
    return;
}