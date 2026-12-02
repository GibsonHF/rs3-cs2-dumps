//
function script21797(): void {
    var int1 = dbrow_getfield(int0, 1515584, 0);
    var int2 = 8;
    var string0 = "";
    var string1 = "<br><sprite=21341> ";
    var string2 = "<sprite=21341> ";
    if ((int1 != -1)) {
        if (((item_getparam(int1, 2650) != -1 as obj) || (item_getparam(int1, 2990) != -1 as struct))) {
            stack("Tools");
            stack(int2);
            script21579();
            int2 = [];
            stack(string2);
            stack(int1);
            stack(1);
            stack(string1);
            script21277();
            string0 = ``;
            stack(string0);
            stack(int2);
            script21580();
            int2 = [];
        };
    };
    if ((int1 != -1)) {
        if (((item_getparam(int1, 2655) != -1 as obj) || (item_getparam(int1, 2675) != -1 as struct))) {
            stack("Ingredients");
            stack(int2);
            script21579();
            int2 = [];
            string0 = `${string2}${script12104(int1, 1, string1)}`;
            stack(string0);
            stack(int2);
            script21580();
            int2 = [];
        };
    };
    stack(int2);
    return;
}