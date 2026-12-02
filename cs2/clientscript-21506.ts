//
function script21506(): void {
    var int2 = -1;
    var int3 = -1;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var string1 = string0;
    var string2 = "";
    if ((int1 == 0)) {
        stack(int0);
        stack(string0);
        script21505();
        [int2, int4, int5, int9] = [];
        if (((int2 != -1) && (int5 < 3))) {
            stack(int2);
            stack(0);
            script21504();
            int7 = [];
            if ((int7 != -1)) {
                stack(string0);
                stack(int7);
                script21501();
                stack(strconcat());
                stack(0);
                return;
            };
        };
    };
    while ((STRING_LENGTH(string1) > 0)) {
        int8 = STRING_LENGTH(string1);
        string2 = SUBSTRING(string1, 0, (int8 - 1));
        stack(string1);
        stack((int8 - 1));
        script21502();
        int6 = [];
        stack(int0);
        stack(string2);
        script21505();
        [int3, int4, int5, int9] = [];
        if ((int3 != -1)) {
            stack(int3);
            stack((int6 + 1));
            script21504();
            int7 = [];
            if ((int7 != -1)) {
                stack(string2);
                stack(int7);
                script21501();
                stack(strconcat());
                stack(0);
                return;
            };
        };
        string1 = string2;
    };
    stack("");
    stack(1);
    return;
}