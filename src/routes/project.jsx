import { useState } from 'react'
import viteLogo from '/vite.svg'
import {Tabs, Tab, Table, Button, Form, Modal, Card} from 'react-bootstrap';
import { companiesData } from '/data.js';

function Project() {
  const [activeCompanyId, setActiveCompanyId] = useState('101lab');

  const activeCompany = companiesData.find(
    (company) => company.companyId === activeCompanyId
  );

  // state 정의
  const [companies, setCompanies] = useState(companiesData);
  const [showModal, setShowModal] = useState(false);

  // 폼 상태
  const [form, setForm] = useState({
    companyId: '',
    projectName: '',
    stack: '',
  });

  //모달 열기, 닫기
  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setForm({
      companyId: '',
      projectName: '',
      stack: '',
    });
  };

  //인풋 변경 처리(공통)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };


  //프로젝트추가
  const handleAddProject = () => {
    if (!form.companyId || !form.projectName || !form.stack) return;
  
    setCompanies((prev) =>
      prev.map((company) =>
        company.companyId === form.companyId
          ? {
              ...company,
              projects: [
                ...company.projects,
                {
                  id: Date.now(),
                  name: form.projectName,
                  stack: form.stack,
                },
              ],
            }
          : company
      )
    );
  
    closeModal();
  };

  //프로젝트 삭제
  const handleDelete = (companyId, projectId) => {
    setCompanies((prev) =>
      prev.map((company) =>
        company.companyId === companyId
          ? {
              ...company,
              projects: company.projects.filter(
                (project) => project.id !== projectId
              ),
            }
          : company
      )
    );
  };
  
  
  


  return (
    <>
      <div className='cont-box'>
        <div class="page-header">
          <h2>Projects</h2>
          <Button variant="primary" className="mb-3" onClick={openModal}> 프로젝트 추가 </Button>
        </div>

        <Tabs defaultActiveKey={companies[0].companyId} className="mb-3">
          {companies.map((company) => (
            <Tab key={company.companyId} eventKey={company.companyId} title={company.companyName}>
              {/* 회사 소개 (하드코딩) */}
              {company.companyId === '101lab' && (
                <div className="company-intro">
                  <p className='date'>2016. 02 ~ 2017. 05</p>
                  <p className='desc'>
                    학원 웹사이트의 유지보수 및 리뉴얼을 진행하며,
                    구조 개선과 디자인 반영을 중심으로 퍼블리싱을 담당했습니다.
                  </p>
                </div>
              )}

              {company.companyId === 'doodliz' && (
                <div className="company-intro">
                  <p className='date'>2023. 04 ~ 2024. 02</p>
                  <p className='desc'>
                    디자인 시스템을 기반으로 SCSS를 활용해 컴포넌트 단위의 퍼블리싱 구조를 직접 설계하고, 
                    유지보수성과 재활용성을 향상시켰습니다.<br/>
                    협업 효율 개선과 코드 일관성 확보를 통해 
                    프로젝트 품질을 한 단계 높였습니다.
                  </p>
                </div>
              )}

              {company.companyId === 'regen' && (
                <div className="company-intro">
                  <p className='date'>2019. 06 ~ 2022. 10</p>
                  <p className='desc'>
                    사진을 공간에 기록하는 AR 기반 하이브리드 앱의 퍼블리싱을 담당하였으며, 
                    주요 화면 구현과 외주 퍼블리싱 작업을 병행했습니다.
                  </p>
                </div>
              )}

              {company.companyId === 'pmd' && (
                <div className="company-intro">
                  <p className='date'>2016. 02 ~ 2017. 05</p>
                  <p className='desc'>
                    다양한 LG 프로젝트에서 PC, 모바일, 반응형·적응형 및 접근성 퍼블리싱을 
                    주도적으로 설계·구현하며 웹사이트 성능과 사용자 경험을 최적화했습니다.
                  </p>
                </div>
              )}

              
              <Table striped hover>
                <colgroup>
                  <col width="40%"></col>
                  <col width="40%"></col>
                  <col width="20%"></col>
                </colgroup>
                <thead>
                  <tr>
                    <th>프로젝트명</th>
                    <th>기술 스택</th>
                    <th>관리</th>
                  </tr>
                </thead>
                <tbody>
                  {company.projects.map((project) => (
                    <tr key={project.id}>
                      <td>{project.name}</td>
                      <td>{project.stack}</td>
                      <td>
                        <Button variant="outline-danger" size="sm" onClick={() => handleDelete(company.companyId, project.id) }>삭제</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Tab>
          ))}
        </Tabs>


        {/* 모달 입력폼 */}
        <Modal show={showModal} onHide={closeModal} centered>
          <Modal.Header closeButton>
            <Modal.Title>프로젝트 추가</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>회사명</Form.Label>
                <Form.Select
                  name="companyId"
                  value={form.companyId}
                  onChange={handleChange}
                >
                  <option value="">선택하세요</option>
                  {companies.map((company) => (
                    <option key={company.companyId} value={company.companyId}>
                      {company.companyName}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>프로젝트명</Form.Label>
                <Form.Control
                  name="projectName"
                  value={form.projectName}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>사용 기술</Form.Label>
                <Form.Control
                  name="stack"
                  value={form.stack}
                  onChange={handleChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={closeModal}>
              취소
            </Button>
            <Button variant="primary" onClick={handleAddProject}>
              추가
            </Button>
          </Modal.Footer>
        </Modal>
      </div>                  
    </>
  )
}

export default Project;