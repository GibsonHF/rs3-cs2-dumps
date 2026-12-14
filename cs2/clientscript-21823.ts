//
function script21823(): void {
    var int2 = 0;
    var int3 = script3981();
    var int4 = 0;
    var int5 = 0;
    var string0 = "";
    var int6 = enum_getvalue(0, 17, 681, int0);
    var int7 = -1;
    var int8 = -1;
    while ((int2 <= int3)) {
        int7 = enum_getvalue(0, 3, 2252 as cs2enum, int2);
        if ((int7 != -1 as quest)) {
            stack(int6);
            stack(int1);
            stack(int7);
            script21607();
            [string0, int5] = [];
            if ((int5 == 1)) {
                if ((quest_getparam(int7, 7829) == -1)) {
                    int8 = 2270;
                } else {
                    int8 = script2107(int7);
                };
                stack(int4);
                stack(string0);
                stack(int8);
                script21571();
                int4 = [];
            };
        };
        int2 = (int2 + 1);
    };
    stack(int4);
    return;
}