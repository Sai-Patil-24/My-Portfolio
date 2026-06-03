import json
import os

log_path = r"C:\Users\Lenovo\.gemini\antigravity\brain\ffa84c2e-df55-446f-8437-0adff680f59e\.system_generated\logs\transcript.jsonl"
out_path = r"c:\Users\Lenovo\OneDrive\Desktop\PROJECTS\PERSONAL PORTFOLIO\src\log_output.txt"

with open(log_path, 'r', encoding='utf-8') as f, open(out_path, 'w', encoding='utf-8') as out:
    for line in f:
        try:
            data = json.loads(line)
            idx = data.get("step_index", 0)
            if idx >= 1180 and idx <= 1201:
                out.write(f"Index: {idx}, Source: {data.get('source')}, Type: {data.get('type')}\n")
                if "content" in data and data["content"]:
                    content = data["content"]
                    out.write(f"Content: {content[:2000].replace(chr(10), ' ')}\n")
                if "tool_calls" in data and data["tool_calls"]:
                    out.write(f"Tool Calls: {json.dumps(data['tool_calls'])[:1000]}\n")
                out.write("-" * 50 + "\n")
        except Exception as e:
            out.write(f"Error at index {idx}: {str(e)}\n")
