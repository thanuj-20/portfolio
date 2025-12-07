import cv2
import numpy as np
from datetime import datetime

# Video settings
width, height = 1920, 1080
fps = 60
duration_seconds = 8
total_frames = fps * duration_seconds

# Create video writer
fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out = cv2.VideoWriter(r'e:\Portfolio\src\assets\typing-bg.mp4', fourcc, fps, (width, height))

# Color scheme - Cyberpunk theme
bg_color = (10, 10, 20)  # Very dark blue-black
text_color = (27, 156, 255)  # Neon cyan blue (#1B9CFF)
cursor_color = (50, 200, 255)  # Brighter cyan for cursor
grid_color = (30, 40, 60)  # Grid lines
text_glow = (100, 180, 255)  # For glow effect

# Typing text
typing_text = "I am a Problem Solver"

# Font settings
font = cv2.FONT_HERSHEY_MONOSPACE
font_scale = 3.5
font_thickness = 3
line_spacing = 80

# Calculate text dimensions for positioning
text_y_start = height // 2 - 100

def add_glow(frame, text, x, y, color, intensity=3):
    """Add a glow effect around text by drawing multiple semi-transparent layers"""
    alpha = 0.1
    glow_color = tuple(int(c * 0.6) for c in color)
    
    for offset in range(15, 0, -2):
        glow_frame = frame.copy()
        cv2.putText(glow_frame, text, (x + offset, y), font, font_scale, glow_color, 1)
        frame = cv2.addWeighted(frame, 1 - alpha, glow_frame, alpha, 0)
    
    return frame

def draw_grid_background(frame):
    """Draw a subtle grid pattern in background"""
    grid_spacing = 80
    alpha = 0.03
    grid_frame = frame.copy()
    
    for x in range(0, width, grid_spacing):
        cv2.line(grid_frame, (x, 0), (x, height), grid_color, 1)
    for y in range(0, height, grid_spacing):
        cv2.line(grid_frame, (0, y), (width, y), grid_color, 1)
    
    frame = cv2.addWeighted(frame, 1 - alpha, grid_frame, alpha, 0)
    return frame

def draw_frame(frame_number):
    """Draw a single frame with progressive typing animation"""
    frame = np.zeros((height, width, 3), dtype=np.uint8)
    frame[:] = bg_color
    
    # Add subtle grid background
    frame = draw_grid_background(frame)
    
    # Calculate typing progress
    # Typing speed: ~50 characters per second (realistic typing speed)
    typing_speed = 40  # characters per second
    total_typing_frames = len(typing_text) / typing_speed * fps
    
    # Calculate which character to display
    current_char_index = int((frame_number / total_frames) * len(typing_text) * 1.2)
    current_char_index = min(current_char_index, len(typing_text))
    
    # Get the text to display (progressively)
    display_text = typing_text[:current_char_index]
    
    # Add decorative top line
    top_line_y = text_y_start - 120
    cv2.line(frame, (200, top_line_y), (1720, top_line_y), text_color, 2)
    
    # Add label "CODE EDITOR" above
    label_text = "$ terminal"
    label_size = cv2.getTextSize(label_text, font, 1, 2)[0]
    cv2.putText(frame, label_text, (250, top_line_y - 40), font, 1, text_color, 2)
    
    # Draw main typing text with progressive reveal
    text_x = 300
    text_y = text_y_start
    
    # Add glow effect to typed text
    frame = add_glow(frame, display_text, text_x, text_y, text_glow, intensity=2)
    
    # Draw the main text
    cv2.putText(frame, display_text, (text_x, text_y), font, font_scale, text_color, font_thickness)
    
    # Draw blinking cursor only at the end of typed text
    if current_char_index < len(typing_text):
        # Cursor blinks during typing
        cursor_blink_speed = 3  # Blink frequency
        if (frame_number // cursor_blink_speed) % 2 == 0:
            # Get position after the last character
            text_size = cv2.getTextSize(display_text, font, font_scale, font_thickness)[0]
            cursor_x = text_x + text_size[0] + 10
            cursor_y = text_y - 20
            
            # Draw blinking cursor
            cv2.line(frame, (cursor_x, cursor_y - 40), (cursor_x, cursor_y + 20), cursor_color, 4)
            
            # Add cursor glow
            cv2.line(frame, (cursor_x - 2, cursor_y - 40), (cursor_x - 2, cursor_y + 20), 
                    tuple(int(c * 0.4) for c in cursor_color), 8)
    else:
        # Cursor at end, blinking
        text_size = cv2.getTextSize(display_text, font, font_scale, font_thickness)[0]
        cursor_x = text_x + text_size[0] + 10
        cursor_y = text_y - 20
        
        blink_cycle = (frame_number // 8) % 2
        if blink_cycle == 0:
            cv2.line(frame, (cursor_x, cursor_y - 40), (cursor_x, cursor_y + 20), cursor_color, 4)
    
    # Add decorative bottom line
    bottom_line_y = text_y + 80
    cv2.line(frame, (200, bottom_line_y), (1720, bottom_line_y), text_color, 1)
    
    # Add subtle corner accents
    accent_length = 30
    accent_thickness = 2
    corners = [
        ((250, 150), (250 + accent_length, 150), (250, 150 + accent_length)),  # Top-left
        ((1670, 150), (1670 - accent_length, 150), (1670, 150 + accent_length)),  # Top-right
        ((250, 930), (250 + accent_length, 930), (250, 930 - accent_length)),  # Bottom-left
        ((1670, 930), (1670 - accent_length, 930), (1670, 930 - accent_length)),  # Bottom-right
    ]
    
    for corner in corners:
        cv2.line(frame, corner[0], corner[1], text_color, accent_thickness)
        cv2.line(frame, corner[0], corner[2], text_color, accent_thickness)
    
    # Add watermark text (optional)
    watermark = "Developer Portfolio"
    watermark_size = cv2.getTextSize(watermark, cv2.FONT_HERSHEY_SIMPLEX, 0.7, 1)[0]
    watermark_x = width - watermark_size[0] - 50
    watermark_y = height - 50
    cv2.putText(frame, watermark, (watermark_x, watermark_y), cv2.FONT_HERSHEY_SIMPLEX, 0.7, 
               tuple(int(c * 0.3) for c in text_color), 1)
    
    return frame

# Generate video frames
print("Generating typing animation video...")
for frame_num in range(total_frames):
    if frame_num % 30 == 0:
        progress = (frame_num / total_frames) * 100
        print(f"Progress: {progress:.1f}% ({frame_num}/{total_frames})")
    
    frame = draw_frame(frame_num)
    out.write(frame)

out.release()
print(f"✓ Video saved successfully: e:\\Portfolio\\src\\assets\\typing-bg.mp4")
print(f"  Duration: {duration_seconds}s at {fps}fps")
print(f"  Resolution: {width}x{height}")
print(f"  Total frames: {total_frames}")
