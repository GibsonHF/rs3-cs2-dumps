//
function script21772(): void {
    var int0 = 97386510;
    var int1 = cc_getparam(4261);
    stack(1622016);
    stack(int1);
    DB_FIND(0);
    var int2 = dbrow_findnext();
    if ((int2 == -1)) {
        return;
    };
    var int3 = dbrow_getfield(int2, 1622032, 0);
    if ((int3 == -1)) {
        return;
    };
    var int4 = dbrow_getfield(int2, 1622048, 0);
    var int5 = (200 + 50);
    if ((script6431() == 1)) {
        int5 = 300;
    };
    var string0 = "";
    var string1 = "";
    var int6 = 0;
    var int7 = 0;
    var int8 = 1;
    while ((int8 <= 20)) {
        stack(int3);
        stack(int8);
        script21776();
        [int6, int7] = [];
        if ((int6 != 0)) {
            stack(int3);
            stack(int8);
            stack(int6);
            stack(int7);
            script21777();
            string1 = [];
            if ((STRING_LENGTH(string1) > 0)) {
                stack(int3);
                stack(int8);
                stack(int6);
                stack(int7);
                script21778();
                if (BRANCH_EQUALS(1)) {
                    string1 = `<str>${string1}</str>`;
                };
                string0 = `${string0}${string1}<br>`;
            };
        };
        int8 = (int8 + 1);
    };
    var string2 = struct_getparam(int3, 4505);
    if (((int3 == 1666) || (int3 == 1653))) {
        string2 = "";
    };
    if ((STRING_LENGTH(string2) > 0)) {
        string0 = `${string0}${string2}<br>`;
    };
    var string3 = struct_getparam(int3, 3631);
    if ((STRING_LENGTH(string3) == 0)) {
        string3 = struct_getparam(int3, 4258);
    };
    if ((STRING_LENGTH(string3) == 0)) {
        string3 = struct_getparam(int3, 1273);
    };
    var string4 = struct_getparam(int3, 1292);
    if ((STRING_LENGTH(string4) == 0)) {
        string4 = struct_getparam(int3, 8050);
    };
    var int9 = script14747(int0, 0, 0, int5, struct_getparam(int3, 1266), -1, 0);
    int9 = script14748(int0, 0, int9);
    var int10 = 0;
    if ((STRING_LENGTH(string3) > 0)) {
        stack(int0);
        stack(int9);
        stack(int5);
        int10 = (int10 + 1);
        stack(int10);
        stack(string3);
        script21773();
        int9 = [];
    };
    if ((STRING_LENGTH(string0) > 0)) {
        stack(int0);
        stack(int9);
        stack(int5);
        int10 = (int10 + 1);
        stack(int10);
        stack(string0);
        script21774();
        int9 = [];
    };
    if ((int4 > 0)) {
        stack(int0);
        stack(int9);
        stack(int5);
        int10 = (int10 + 1);
        stack(int10);
        stack(`Minimum players: ${inttostring(int4, 10)}`);
        script21773();
        int9 = [];
    };
    if ((STRING_LENGTH(string4) > 0)) {
        stack(int0);
        stack(int9);
        stack(int5);
        int10 = (int10 + 1);
        stack(int10);
        stack(string4);
        script21773();
        int9 = [];
    };
    IF_SETSIZE(int5, (int9 - 2), 0, 0, int0);
    return;
}