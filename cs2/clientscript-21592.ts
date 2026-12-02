//
function script21592(): void {
    var string1 = "<sprite=21341> ";
    stack("Planting");
    stack(int3);
    script21579();
    var int3 = [];
    var string2 = `${string1}${inttostring(int1, 10)} x ${OC_NAME(int0)} in ${string0}`;
    if ((int0 == 58976)) {
        string2 = strconcat(string2, `<br>${string1}Also requires 1 x ${OC_NAME(1391 as obj)}`);
    };
    stack(string2);
    stack(int3);
    script21580();
    int3 = [];
    var int4 = 0;
    var string3 = "";
    stack(int2);
    stack(-1);
    stack(int0);
    script21298();
    [int4, string3] = [];
    if ((int4 > 0)) {
        string3 = script3382(-1, (int4 / 60), MODULO(int4, 60), -1, 1, 0);
    };
    if ((STRING_LENGTH(string3) > 0)) {
        stack("Growth time");
        stack(int3);
        script21579();
        int3 = [];
        stack(`${string1}${string3}`);
        stack(int3);
        script21580();
        int3 = [];
    };
    var int5 = 1;
    if (((int0 == 5317) || (int0 == 5375))) {
        int5 = 3;
    };
    var int6 = 0;
    var int7 = -1;
    var int8 = 0;
    var string4 = "";
    while ((int6 < int5)) {
        stack(int0);
        stack(int6);
        script21297();
        [int7, int8] = [];
        if ((int7 != -1)) {
            if ((STRING_LENGTH(string4) > 0)) {
                string4 = strconcat(string4, "<br>");
            };
            string4 = strconcat(string4, `${string1}${inttostring(int8, 10)} x ${OC_NAME(int7)}`);
        };
        int6 = (int6 + 1);
    };
    if ((STRING_LENGTH(string4) > 0)) {
        stack("Protection payment");
        stack(int3);
        script21579();
        int3 = [];
        stack(string4);
        stack(int3);
        script21580();
        int3 = [];
    };
    stack(int3);
    return;
}