package com.crm.controller;

import com.crm.dto.UserInfoDTO;
import com.crm.service.UserService;
import com.crm.util.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/info")
    public Result<UserInfoDTO> getUserInfo(@AuthenticationPrincipal Long userId) {
        UserInfoDTO userInfo = userService.getUserInfo(userId);
        return Result.success(userInfo);
    }
}
