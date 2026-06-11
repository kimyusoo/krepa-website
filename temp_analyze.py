# -*- coding: utf-8 -*-
import pandas as pd
import os
import sys
import warnings
warnings.filterwarnings('ignore')

sys.stdout.reconfigure(encoding='utf-8')

data_dir = r"D:\ai\rhompage\data"

# Search for 부동산 related entries in the main journals file
fname = "재단_등재(후보)학술지_현황[2026-06-11].xls"
path = os.path.join(data_dir, fname)

# Try reading with no header to see all data
xl = pd.ExcelFile(path, engine="xlrd")
df = xl.parse(xl.sheet_names[0], header=None)
print("=== 재단_등재(후보)학술지_현황 전체 내용 ===")
print(df.to_string())

# Now check all files for 부동산 or 부동산정책
print("\n\n=== 부동산 관련 검색 ===")
all_files = [f for f in os.listdir(data_dir) if f.endswith('.xls') or f.endswith('.xlsx')]
for fname in sorted(all_files):
    path = os.path.join(data_dir, fname)
    try:
        xl = pd.ExcelFile(path, engine="xlrd")
        for sheet in xl.sheet_names:
            df = xl.parse(sheet, header=None)
            # Convert all to string and search
            df_str = df.astype(str)
            mask = df_str.apply(lambda col: col.str.contains('부동산', na=False)).any(axis=1)
            if mask.any():
                print(f"\n파일: {fname}, 시트: {sheet}")
                print(df[mask].to_string())
    except:
        pass