//
function script21305(): void {
    var int1 = -1;
    var int2 = -1;
    var int3 = -1;
    var int4 = -1;
    var int5 = -1;
    var string1 = "";
    stack(int0);
    script21304();
    [int1, int2, int3, int4, int5] = [];
    if ((((((int1 == -1) && (int2 == -1)) && (int3 == -1)) && (int4 == -1)) && (int5 == -1))) {
        stack("None");
        return;
    };
    if ((int1 != -1)) {
        string1 = OC_NAME(int1);
    };
    if ((int2 != -1)) {
        stack(string1);
        stack(OC_NAME(int2));
        stack(string0);
        script21269();
        string1 = [];
    };
    if ((int3 != -1)) {
        stack(string1);
        stack(OC_NAME(int3));
        stack(string0);
        script21269();
        string1 = [];
    };
    if ((int4 != -1)) {
        stack(string1);
        stack(OC_NAME(int4));
        stack(string0);
        script21269();
        string1 = [];
    };
    if ((int5 != -1)) {
        stack(string1);
        stack(OC_NAME(int5));
        stack(string0);
        script21269();
        string1 = [];
    };
    stack(string1);
    return;
}