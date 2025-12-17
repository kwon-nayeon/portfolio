import { useState } from 'react'
import viteLogo from '/vite.svg'
import {Table} from 'react-bootstrap';

function Logic() {
    return(
        <>
        <div className='cont-box'>
            <div class="page-header logic">
                <h2>Logic</h2>
                <strong>단순 결과물이 아닌, 구현 의도를 설명하기 위해 구성한 페이지입니다.</strong>
            </div>
            

            <Table striped hover>
                <thead>
                    <tr>
                    <th>구현 기능</th>
                    <th>사용한 React 개념</th>
                    <th>설명</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                    <td>회사별 탭 전환</td>
                    <td>Tabs / Tab, map</td>
                    <td>
                        회사 데이터를 기준으로 탭을 동적으로 생성하고,<br/>
                        선택된 탭에 따라 프로젝트 목록을 분기하여 렌더링
                    </td>
                    </tr>

                    <tr>
                    <td>프로젝트 목록 렌더링</td>
                    <td>상태 기반 렌더링</td>
                    <td>
                        정적인 데이터가 아닌 상태(state)로 관리하여<br/>
                        데이터 변경 시 UI가 즉시 반영되도록 구성
                    </td>
                    </tr>

                    <tr>
                    <td>프로젝트 추가</td>
                    <td>useState, Modal, Form</td>
                    <td>
                        모달 입력 폼을 통해 프로젝트를 추가하고,<br/>
                        선택한 회사의 프로젝트 목록에만 삽입
                    </td>
                    </tr>

                    <tr>
                    <td>선택 회사에 데이터 삽입</td>
                    <td>배열 map을 활용한 상태 업데이트</td>
                    <td>
                        전체 데이터를 직접 수정하지 않고,<br/>
                        선택된 회사 객체만 업데이트하도록 구현
                    </td>
                    </tr>

                    <tr>
                    <td>프로젝트 삭제</td>
                    <td>filter, 불변성 유지</td>
                    <td>
                        filter를 사용해 특정 프로젝트만 제거하고,<br/>
                        기존 상태를 유지한 채 새로운 배열을 생성
                    </td>
                    </tr>

                    <tr>
                    <td>입력 폼 초기화</td>
                    <td>Controlled Component</td>
                    <td>
                        입력값을 상태로 관리하여<br/>
                        취소 시 폼 초기화 및 모달 종료 처리
                    </td>
                    </tr>
                </tbody>
            </Table>

        <div className='wrap-code'>
            <div className="code-section">
                <div className="code-block">
                    <div className="code-title">프로젝트 추가 로직</div>
                    <pre>
                        <code>
            {`setCompanies((prev) =>
            prev.map((company) =>
                company.companyId === form.companyId
                ? {
                    ...company,
                    projects: [...company.projects, newProject],
                    }
                : company
            )
            );`}
                        </code>
                    </pre>
                </div>
                <p className="code-desc">
                    선택한 회사에만 프로젝트가 추가되도록
                    <strong> map 기반 상태 업데이트</strong>를 적용했습니다.
                </p>
            </div>
        </div>





            <div className="code-section">
                <div className="code-block">
                    <div className="code-title">선택한 프로젝트 제거 로직</div>
                    <pre>
                        <code>{`projects.filter((project) => project.id !== projectId);`}</code>
                    </pre>
                </div>
                <p className="code-desc">
                    <strong>filter를 사용해 원본 배열을 변경하지 않고</strong> 삭제 처리를 합니다.
                </p>
            </div>
        </div>
                
        </>
    )
}

export default Logic;