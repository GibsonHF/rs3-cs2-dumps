//
function script21731(): void {
    var int3 = (int0 * int1);
    var int4 = 0;
    var int5 = 0;
    if ((int2 < int3)) {
        int4 = (int3 - int2);
        int5 = ((int0 + int1) - 1);
        while ((int4 >= int5)) {
            if (((int0 > 1) && (int1 > 1))) {
                int4 = (int4 - int5);
                var int0 = (int0 - 1);
                var int1 = (int1 - 1);
                int5 = ((int0 + int1) - 1);
            };
            while ((int4 >= int0)) {
                if ((int1 > 1)) {
                    int4 = (int4 - int0);
                    int1 = (int1 - 1);
                };
                while ((int4 >= int1)) {
                    if ((int0 > 1)) {
                        int4 = (int4 - int1);
                        int0 = (int0 - 1);
                    };
                    stack(int0);
                    stack(int1);
                    return;
                };
                stack(int0);
                stack(int1);
                return;
            };
            while ((int4 >= int1)) {
                if ((int0 > 1)) {
                    int4 = (int4 - int1);
                    int0 = (int0 - 1);
                };
                stack(int0);
                stack(int1);
                return;
            };
            stack(int0);
            stack(int1);
            return;
        };
        while ((int4 >= int0)) {
            if ((int1 > 1)) {
                int4 = (int4 - int0);
                int1 = (int1 - 1);
            };
            while ((int4 >= int1)) {
                if ((int0 > 1)) {
                    int4 = (int4 - int1);
                    int0 = (int0 - 1);
                };
                stack(int0);
                stack(int1);
                return;
            };
            stack(int0);
            stack(int1);
            return;
        };
        while ((int4 >= int1)) {
            if ((int0 > 1)) {
                int4 = (int4 - int1);
                int0 = (int0 - 1);
            };
            stack(int0);
            stack(int1);
            return;
        };
    };
    stack(int0);
    stack(int1);
    return;
}