import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { InputContainer, Label, StyledTextField } from "./style";
import { MenuItem, useTheme, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import styled from "styled-components";
import PhoneInput from "react-phone-input-2";
import EditIcon from "../../../assets/images/editIcon.svg";
import Tooltip from "../Tooltip";

// Styled components for Circular Checkboxes
const StyledCheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`;

const StyledCheckboxOption = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;

  input[type="checkbox"] {
    appearance: none;
    width: 18px;
    height: 18px;
    border: 2px solid ${(props) => props.theme.palette.primary.main};
    border-radius: 50%;
    cursor: pointer;
    position: relative;

    &:checked {
      background-color: ${(props) => props.theme.palette.primary.main};
    }

    &:checked::after {
      content: "";
      display: block;
      width: 10px;
      height: 10px;
      background-color: white;
      border-radius: 50%;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }

  span {
    font-size: 0.875rem;
    color: ${(props) => props.theme.palette.text.primary};
  }
`;

const StyledErrorText = styled.span`
  color: red;
  font-size: 0.75rem;
  margin-top: 4px;
`;

const ControlledInput = ({
  control,
  name,
  label,
  type = "text",
  options = [],
  placeholder = "",
  rules = {},
  onEditClick,
}) => {
  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <InputContainer>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Label theme={theme} htmlFor={name}>
          {label} {rules?.required && <span style={{ color: "red" }}>*</span>}
        </Label>
        {onEditClick && (
          <Tooltip
            title={`Click here to edit your ${label?.toLowerCase()}`}
            placement="top"
          >
            <img
              src={EditIcon}
              alt="editIcon"
              onClick={onEditClick}
              style={{ width: "28px", height: "28px" }}
            />
          </Tooltip>
        )}
      </div>

      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState }) => {
          const { error } = fieldState;

          switch (type) {
            case "textWithEdit":
            case "emailWithEdit":
            case "dateWithEdit":
              return (
                <StyledTextField
                  {...field}
                  id={name}
                  type={type === "dateWithEdit" ? "date" : "text"}
                  placeholder={placeholder}
                  error={!!error}
                  helperText={error?.message}
                />
              );

            case "checkbox":
              return (
                <>
                  <StyledCheckboxGroup>
                    {options.map((option) => (
                      <StyledCheckboxOption key={option.value} theme={theme}>
                        <input
                          type="checkbox"
                          value={option.value}
                          checked={field.value.includes(option.value)}
                          onChange={(e) => {
                            const selectedValue = e.target.value;
                            const newValue = e.target.checked
                              ? [...field.value, selectedValue]
                              : field.value.filter((v) => v !== selectedValue);
                            field.onChange(newValue);
                          }}
                        />
                        <span>{option.label}</span>
                      </StyledCheckboxOption>
                    ))}
                  </StyledCheckboxGroup>
                  {error && <StyledErrorText>{error.message}</StyledErrorText>}
                </>
              );

            case "select":
              return (
                <StyledTextField
                  select
                  {...field}
                  id={name}
                  error={!!error}
                  helperText={error?.message}
                >
                  {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </StyledTextField>
              );

            case "password":
              return (
                <StyledTextField
                  {...field}
                  id={name}
                  type={showPassword ? "text" : "password"}
                  placeholder={placeholder}
                  error={!!error}
                  helperText={error?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              );

            case "phone":
              return (
                <div style={{ marginBottom: error ? "1rem" : "1rem" }}>
                  <PhoneInput
                    country="jo"
                    value={field.value}
                    onChange={field.onChange}
                    inputStyle={{
                      width: "100%",
                      height: "56px",
                      fontSize: "16px",
                      borderColor: error ? theme.palette.error.main : "#ced4da",
                    }}
                    buttonStyle={{
                      borderTopLeftRadius: "4px",
                      borderBottomLeftRadius: "4px",
                    }}
                  />
                  {error && (
                    <span
                      style={{
                        color: theme.palette.error.main,
                        fontSize: "0.75rem",
                        marginTop: "4px",
                        display: "block",
                      }}
                    >
                      {error.message}
                    </span>
                  )}
                </div>
              );

            default:
              return (
                <StyledTextField
                  {...field}
                  id={name}
                  type={type}
                  placeholder={placeholder}
                  error={!!error}
                  helperText={error?.message}
                />
              );
          }
        }}
      />
    </InputContainer>
  );
};

export default ControlledInput;
