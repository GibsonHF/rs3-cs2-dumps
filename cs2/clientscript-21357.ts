//
function script21357(): void {
    var int9 = 0;
    var int10 = script6428(int7, 2);
    switch (int4) {
        case -1: {
            return;
        }
        case 7848: {
            stack(int1);
            int9 = script18986();
            stack(int9);
            stack(int10);
            stack(int3);
            stack(int5);
            script21358();
            return;
        }
        case 7847: {
            if ((int2 == 0)) {
                if ((WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int0, 1605664, 0)) == 1)) {
                    int9 = 1;
                };
                if ((script17431(int0, 0) >= 100)) {
                    int9 = 1;
                };
                stack(int9);
                stack(int10);
                stack(int3);
                stack(int5);
                script21358();
                return;
            };
            stack(int0);
            stack(int1);
            stack(int5);
            stack(int6);
            stack(int4);
            stack(int7);
            script21365();
            return;
        }
    };
    if ((DB_GETROWTABLE(int4) == 392)) {
        stack(int4);
        stack(int5);
        stack(0);
        script21367();
        return;
    };
    stack(int4);
    stack(int2);
    stack(int3);
    stack(int5);
    stack(int6);
    stack(int7);
    stack(0);
    stack(int8);
    script21359();
    return;
}