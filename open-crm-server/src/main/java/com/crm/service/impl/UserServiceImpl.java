package com.crm.service.impl;

import cn.hutool.crypto.digest.BCrypt;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.crm.dto.LoginDTO;
import com.crm.dto.MenuDTO;
import com.crm.dto.UserInfoDTO;
import com.crm.entity.Role;
import com.crm.entity.User;
import com.crm.mapper.RoleMapper;
import com.crm.mapper.UserMapper;
import com.crm.service.MenuService;
import com.crm.service.UserService;
import com.crm.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {
    
    private final JwtUtil jwtUtil;
    private final RoleMapper roleMapper;
    private final MenuService menuService;
    private final com.crm.mapper.MenuMapper menuMapper;

    @Override
    public Map<String, Object> login(LoginDTO loginDTO) {
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(User::getUsername, loginDTO.getUsername());
        User user = this.getOne(wrapper);
        
        if (user == null) {
            throw new RuntimeException("用户不存在");
        }
        
        if (user.getStatus() != 1) {
            throw new RuntimeException("用户已被禁用");
        }
        
        String inputPassword = loginDTO.getPassword();
        String storedPassword = user.getPassword();
        boolean passwordMatch = false;
        
        if (storedPassword.startsWith("$2")) {
            try {
                passwordMatch = BCrypt.checkpw(inputPassword, storedPassword);
            } catch (Exception e) {
                passwordMatch = inputPassword.equals(storedPassword);
            }
        } else {
            passwordMatch = inputPassword.equals(storedPassword);
        }
        
        if (!passwordMatch) {
            throw new RuntimeException("密码错误");
        }
        
        String token = jwtUtil.generateToken(user.getId(), user.getUsername());
        
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("userId", user.getId());
        result.put("username", user.getUsername());
        return result;
    }

    @Override
    public UserInfoDTO getUserInfo(Long userId) {
        User user = this.getById(userId);
        if (user == null) {
            throw new RuntimeException("用户不存在");
        }
        
        List<Role> roles = roleMapper.selectRolesByUserId(userId);
        List<String> roleNames = roles.stream()
                .map(Role::getRoleCode)
                .collect(Collectors.toList());
        
        List<String> permissions = menuMapper.selectPermsByUserId(userId);
        
        List<MenuDTO> menus = menuService.getUserMenus(userId);
        
        UserInfoDTO userInfo = new UserInfoDTO();
        userInfo.setId(user.getId());
        userInfo.setUsername(user.getUsername());
        userInfo.setNickname(user.getNickname());
        userInfo.setAvatar(user.getAvatar());
        userInfo.setEmail(user.getEmail());
        userInfo.setPhone(user.getPhone());
        userInfo.setRoles(roleNames);
        userInfo.setPermissions(permissions);
        userInfo.setMenus(menus);
        
        return userInfo;
    }

    @Override
    public void logout(Long userId) {
        // JWT无状态，登出由前端处理
    }
}
