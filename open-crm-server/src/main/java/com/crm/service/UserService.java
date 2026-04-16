package com.crm.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.crm.dto.LoginDTO;
import com.crm.dto.UserInfoDTO;
import com.crm.entity.User;
import java.util.Map;

public interface UserService extends IService<User> {
    Map<String, Object> login(LoginDTO loginDTO);
    UserInfoDTO getUserInfo(Long userId);
    void logout(Long userId);
}
