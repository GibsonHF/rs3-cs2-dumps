//
function script21366(): void {
    var string0 = "Complete earlier steps in your Journey to unlock this step.";
    stack(21353);
    stack(-2147483645);
    stack(int0);
    stack(8);
    stack(int4);
    stack(18);
    stack(int6);
    CC_SETONMOUSEOVER("iiiiii");
    stack(21353);
    stack(-2147483645);
    stack(int0);
    stack(8);
    stack(int3);
    stack(18);
    stack(int5);
    CC_SETONMOUSELEAVE("iiiiii");
    CC_SETOPBASE("<col=F8D56B>Tier Completion");
    if ((int2 == 1)) {
        CC_SETOP(1, "Select");
        stack(21371);
        stack(-2147483645);
        stack(int0);
        stack(int1);
        CC_SETONOP("iii");
    } else {
        CC_SETOP(1, "Select");
        CC_SETONOP(callback(script15194, string0, -2147483645));
    };
    CC_SETNOCLICKTHROUGH(true);
    return;
}