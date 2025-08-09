FROM llama3:8b
PARAMETER num_ctx 2048
PARAMETER num_predict 200
PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER top_k 40
TEMPLATE """{{ .Prompt }}"""
